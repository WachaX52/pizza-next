import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import Database from 'better-sqlite3';
import path from 'path';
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
    const { message, cart } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Invalid message' },
        { status: 400 }
      );
    }

    // Get data from database
    const dbPath = path.join(process.cwd(), 'database.db');
    const db = new Database(dbPath);
    const pizzas = db.prepare('SELECT * FROM pizzas').all() as Pizza[];
    const drinks = db.prepare('SELECT * FROM drinks').all() as any[];
    const promotionsRaw = db.prepare('SELECT * FROM promotions WHERE active = 1 ORDER BY priority DESC').all() as PromotionRow[];
    db.close();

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
${pizzas.map((p) => `- ${p.name} (${p.price} ₴): ${p.description}`).join('\n')}

ДОСТУПНІ НАПОЇ:
${drinks.map((d) => `- ${d.name} (${d.price} ₴, ${d.volume}): ${d.description}`).join('\n')}

АКТИВНІ АКЦІЇ:
${promotions.map((p) => {
  const conditions = [];
  if (p.conditions.min_items) conditions.push(`мін. ${p.conditions.min_items} товарів`);
  if (p.conditions.min_total) conditions.push(`мін. сума ${p.conditions.min_total}₴`);
  if (p.conditions.required_items?.pizza) conditions.push(`${p.conditions.required_items.pizza} піца`);
  if (p.conditions.required_items?.drink) conditions.push(`${p.conditions.required_items.drink} напій`);
  
  return `- ${p.title}: ${p.description} (Умови: ${conditions.join(', ')})`;
}).join('\n')}

ПОТОЧНИЙ КОШИК:
${cart && cart.length > 0 ? cart.map((item: any) => `- ${item.name} x${item.quantity} (${item.price}₴)`).join('\n') : 'Порожній'}

АНАЛІЗ АКЦІЙ:
${promotionRecommendation}

ДОСТУПНІ АКЦІЇ ЗАРАЗ:
${available.length > 0 ? available.map(p => `- ${p.title}`).join('\n') : 'Немає доступних'}

МАЙЖЕ ДОСТУПНІ АКЦІЇ:
${almostAvailable.length > 0 ? almostAvailable.map(({ promotion, validation }) => 
  `- ${promotion.title}: ${validation.reason}`
).join('\n') : 'Немає'}

ПРАВИЛА:
1. Якщо користувач просить пораду - дай рекомендацію (action: "recommend")
2. Якщо користувач хоче додати піцу - поверни action: "add_to_cart" з type: "pizza" та itemId
3. Якщо користувач хоче додати напій - поверни action: "add_to_cart" з type: "drink" та itemId
4. Можеш рекомендувати напої до піци
5. ВАЖЛИВО: Активно рекомендуй акції! Якщо акція майже доступна - підкажи що додати
6. Якщо користувач питає про акції - розкажи детально про умови
7. Відповідай українською мовою
8. Будь дружнім та корисним

ПРИКЛАДИ РЕКОМЕНДАЦІЙ З АКЦІЯМИ:
- "Якщо додати ще одну піцу, ви зможете скористатися акцією '2 піци за ціною 1' і заощадити!"
- "Додайте напій до вашої піци і отримайте знижку 15% на напій за акцією 'Комбо'!"
- "Ваше замовлення на 480₴. Додайте ще товарів на 20₴ і отримаєте безкоштовну доставку!"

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
  "itemId": 1,
  "text": "Піца додана в кошик!"
}

Для додавання напою:
{
  "action": "add_to_cart",
  "type": "drink",
  "itemId": 1,
  "text": "Напій доданий в кошик!"
}

ВАЖЛИВО: Завжди повертай валідний JSON!`;

    // Call OpenAI
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.7,
      max_tokens: 500,
    });

    const responseText = completion.choices[0]?.message?.content;

    if (!responseText) {
      throw new Error('No response from OpenAI');
    }

    const response = JSON.parse(responseText);

    // Validate response
    if (!response.action || !response.text) {
      throw new Error('Invalid AI response format');
    }

    return NextResponse.json({ response });
  } catch (error) {
    console.error('AI API Error:', error);
    return NextResponse.json(
      { error: 'Failed to process AI request' },
      { status: 500 }
    );
  }
}
