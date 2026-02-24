# 🤖 AI Асистент - Інструкція по встановленню

## 1. Встановіть OpenAI SDK

```bash
npm install openai
```

## 2. Налаштуйте .env

Додайте в файл `.env` (або `.env.local`):

```env
OPENAI_API_KEY=your_openai_api_key_here
```

Отримати ключ можна на: https://platform.openai.com/api-keys

## 3. Структура файлів

```
src/
├── app/
│   └── api/
│       └── ai/
│           └── route.ts          ✓ API endpoint
├── components/
│   └── ai/
│       ├── ai-button.tsx         ✓ Floating кнопка
│       └── ai-chat.tsx           ✓ Чат інтерфейс
├── store/
│   └── ai.store.ts               ✓ Zustand store
└── types/
    └── ai.types.ts               ✓ Типи
```

## 4. Архітектура

### Клієнтська частина

1. **AiButton** - floating кнопка в правому нижньому куті
   - Fixed position (bottom: 24px, right: 24px)
   - Градієнт purple
   - Pulse анімація
   - Hover ефекти

2. **AiChat** - модальний чат
   - React Portal
   - Блокування scroll
   - Закриття по Escape / клік поза чатом
   - Auto-scroll до нових повідомлень
   - Loading state з анімацією

3. **useAiStore** - управління станом
   - isAiOpen, openAi, closeAi, toggleAi

### Серверна частина

**API Route: /api/ai**

Потік:
1. Отримує повідомлення користувача + поточний кошик
2. Завантажує піци з SQLite
3. Формує system prompt з інструкціями
4. Викликає OpenAI API (gpt-4o-mini, JSON mode)
5. Парсить відповідь
6. Повертає JSON: `{ action, text, pizzaId? }`

### Інтеграція з кошиком

Якщо AI повертає `action: "add_to_cart"`:
1. Завантажуємо деталі піци з `/api/pizzas`
2. Викликаємо `useCartStore().addItem(pizza)`
3. Показуємо повідомлення користувачу

## 5. Використання

AI вже інтегрований в `layout.tsx`:

```tsx
<AiButton />
<AiChat />
```

Просто запустіть проект:

```bash
npm run dev
```

## 6. Приклади взаємодії

### Рекомендація

**User:** "Порадь мені піцу"

**AI Response:**
```json
{
  "action": "recommend",
  "text": "Рекомендую спробувати Маргариту - класична піца з томатами та моцарелою за 450₴"
}
```

### Додавання в кошик

**User:** "Додай Маргариту в кошик"

**AI Response:**
```json
{
  "action": "add_to_cart",
  "pizzaId": 1,
  "text": "Піца Маргарита додана в кошик!"
}
```

→ Автоматично викликається `addItem()`

## 7. Особливості

✅ **SSR-safe** - mounted флаг + useEffect
✅ **React Portal** - рендер поза DOM-ієрархією
✅ **Блокування scroll** - overflow: hidden при відкритті
✅ **Auto-scroll** - автоматичний скрол до нових повідомлень
✅ **Loading state** - анімовані крапки
✅ **Error handling** - обробка помилок API
✅ **Типізація** - повна TypeScript типізація
✅ **JSON mode** - структуровані відповіді від OpenAI
✅ **Context aware** - AI знає про поточний кошик

## 8. API Endpoints

### POST /api/ai

**Request:**
```json
{
  "message": "Порадь мені піцу",
  "cart": [
    { "id": 1, "name": "Маргарита", "quantity": 2 }
  ]
}
```

**Response:**
```json
{
  "response": {
    "action": "recommend",
    "text": "Рекомендую..."
  }
}
```

## 9. Налаштування AI

Ви можете змінити поведінку AI в `src/app/api/ai/route.ts`:

- **model**: `gpt-4o-mini` (швидкий і дешевий) або `gpt-4o` (потужніший)
- **temperature**: 0.7 (креативність)
- **max_tokens**: 500 (довжина відповіді)
- **system prompt**: інструкції для AI

## 10. Готово!

AI-асистент повністю інтегрований. Натисніть на фіолетову кнопку в правому нижньому куті та спробуйте!

### Приклади запитів:

- "Порадь мені піцу"
- "Що найдешевше?"
- "Додай Маргариту в кошик"
- "Які піци у вас є?"
- "Що в моєму кошику?"
