import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { getDb } from '@/lib/db';
import { Promotion, PromotionConditions } from '@/types/promotion.types';
import { getAvailablePromotionsForCart, generatePromotionRecommendation } from '@/lib/promotions/engine';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

interface Pizza {
  id: number;
  name: string;
  title: string;
  description: string;
  price: number;
  category: string;
}

interface PromotionRow {
  id: number;
  title: string;
  description: string;
  discount_percent: number;
  discount_amount: number;
  image: string;
  type: string;
  conditions: string;
  stackable: number;
  active: number;
  priority: number;
  created_at: string;
}

export async function POST(request: NextRequest) {
  try {
    // Check API key
    if (!process.env.OPENAI_API_KEY) {
      console.error('❌ OPENAI_API_KEY is not set');
      return NextResponse.json(
        { error: 'AI service is not configured. Please add OPENAI_API_KEY to .env file.' },
        { status: 500 }
      );
    }

    const { message, cart } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Invalid message' },
        { status: 400 }
      );
    }

    console.log('🤖 AI Request:', { message, cartSize: cart?.length || 0 });

    // Get data from database
    const db = getDb();
    const pizzas = db.prepare('SELECT * FROM pizzas').all() as Pizza[];
    const drinks = db.prepare('SELECT * FROM drinks').all() as any[];
    
    // Get promotions (handle empty table gracefully)
    let promotionsRaw: PromotionRow[] = [];
    try {
      promotionsRaw = db.prepare('SELECT * FROM promotions WHERE active = 1 ORDER BY priority DESC').all() as PromotionRow[];
    } catch (error) {
      console.warn('⚠️ Promotions table issue, using empty array:', error);
      promotionsRaw = [];
    }

    console.log('📊 Data loaded:', { pizzas: pizzas.length, drinks: drinks.length, promotions: promotionsRaw.length });

    // Parse promotions
    const promotions: Promotion[] = promotionsRaw.map(promo => ({
      ...promo,
      type: promo.type as Promotion['type'],
      conditions: JSON.parse(promo.conditions) as PromotionConditions,
      stackable: Boolean(promo.stackable),
      active: Boolean(promo.active),
    }));

    // Analyze promotions for cart
    const { available, almostAvailable } = getAvailablePromotionsForCart(promotions, cart || []);
    const promotionRecommendation = generatePromotionRecommendation(promotions, cart || []);

    // Prepare system prompt
    const systemPrompt = `Ти AI-асистент піцерії. Твоя задача - допомагати користувачам обирати піцу, напої та активувати акції.

ДОСТУПНІ ПІЦИ:
${pizzas.map((p) => `ID: ${p.id}, Назва: "${p.name}", Англійська: "${p.title}", Ціна: ${p.price} ₴, Опис: ${p.description}`).join('\n')}

ДОСТУПНІ НАПОЇ:
${drinks.map((d) => `ID: ${d.id}, Назва: "${d.name}", Ціна: ${d.price} ₴, Об'єм: ${d.volume}, Опис: ${d.description}`).join('\n')}

ПОТОЧНИЙ КОШИК:
${cart && cart.length > 0 ? cart.map((item: any) => `- ${item.name} x${item.quantity} (${item.price}₴)`).join('\n') : 'Порожній'}

ПРАВИЛА:
1. Якщо користувач просить пораду - дай рекомендацію (action: "recommend")
2. Якщо користувач хоче додати піцу - ОБОВ'ЯЗКОВО знайди ТОЧНУ назву піци в списку вище
3. Для додавання піци поверни action: "add_to_cart" з type: "pizza" та ПРАВИЛЬНИМ itemId
4. ВАЖЛИВО: Шукай піцу за назвою (name) або англійською назвою (title)
5. Якщо користувач пише "Песто" - шукай піцу з name="Песто" (ID: ${pizzas.find(p => p.name.toLowerCase().includes('песто'))?.id || 'не знайдено'})
6. Якщо користувач пише "Пепероні" - шукай піцу з name="Пепероні" (ID: ${pizzas.find(p => p.name.toLowerCase().includes('пепероні'))?.id || 'не знайдено'})
7. НІКОЛИ не вибирай випадкову піцу! Завжди перевіряй назву!
8. Якщо не впевнений в назві - попроси уточнення
9. Відповідай українською мовою
10. Будь дружнім та корисним

ПРИКЛАДИ ПРАВИЛЬНИХ ВІДПОВІДЕЙ:
Користувач: "Додай Песто"
Відповідь: {"action": "add_to_cart", "type": "pizza", "itemId": ${pizzas.find(p => p.name.toLowerCase().includes('песто'))?.id || 15}, "text": "Піца Песто додана в кошик!"}

Користувач: "Хочу Пепероні"
Відповідь: {"action": "add_to_cart", "type": "pizza", "itemId": ${pizzas.find(p => p.name.toLowerCase().includes('пепероні'))?.id || 2}, "text": "Піца Пепероні додана в кошик!"}

Користувач: "Що порадиш?"
Відповідь: {"action": "recommend", "text": "Рекомендую спробувати Пепероні - класична піца з пікантною ковбасою!"}

ФОРМАТ ВІДПОВІДІ (JSON):
Для рекомендації:
{
  "action": "recommend",
  "text": "Твоя порада користувачу"
}

Для додавання піци:
{
  "action": "add_to_cart",
  "type": "pizza",
  "itemId": <ПРАВИЛЬНИЙ_ID_ПІЦИ>,
  "text": "Піца <НАЗВА> додана в кошик!"
}

Для додавання напою:
{
  "action": "add_to_cart",
  "type": "drink",
  "itemId": <ПРАВИЛЬНИЙ_ID_НАПОЮ>,
  "text": "Напій <НАЗВА> доданий в кошик!"
}

ВАЖЛИВО: Завжди повертай валідний JSON з ПРАВИЛЬНИМ itemId!`;

    // Call OpenAI
    console.log('🚀 Calling OpenAI API...');
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.3, // Lower temperature for more precise matching
      max_tokens: 500,
    });

    const responseText = completion.choices[0]?.message?.content;
    console.log('✅ OpenAI Response:', responseText);

    if (!responseText) {
      throw new Error('No response from OpenAI');
    }

    let response;
    try {
      response = JSON.parse(responseText);
    } catch (parseError) {
      console.error('❌ JSON Parse Error:', parseError);
      throw new Error('Invalid JSON response from AI');
    }

    // Validate response
    if (!response.action || !response.text) {
      console.error('❌ Invalid response format:', response);
      throw new Error('Invalid AI response format');
    }

    console.log('✅ AI Response validated:', response);

    return NextResponse.json({ response });
  } catch (error: any) {
    console.error('❌ AI API Error:', error);
    
    // Specific error messages
    if (error.code === 'invalid_api_key') {
      return NextResponse.json(
        { error: 'Invalid OpenAI API key. Please check your .env file.' },
        { status: 500 }
      );
    }
    
    if (error.code === 'insufficient_quota') {
      return NextResponse.json(
        { error: 'OpenAI API quota exceeded. Please check your billing.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { 
        error: 'Failed to process AI request',
        details: error.message || 'Unknown error'
      },
      { status: 500 }
    );
  }
}
