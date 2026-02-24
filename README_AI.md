# 🤖 AI Асистент - Готово!

## ✅ Що реалізовано

### 1. UI Компоненти
✅ **AiButton** - floating кнопка в правому нижньому куті
  - Fixed position (bottom: 24px, right: 24px)
  - Фіолетовий градієнт
  - Pulse анімація
  - Hover ефекти (scale + shadow)

✅ **AiChat** - модальний чат інтерфейс
  - React Portal
  - Затемнення фону
  - Закриття по Escape / клік поза чатом
  - Блокування scroll при відкритті
  - Auto-scroll до нових повідомлень
  - Loading state з анімацією
  - Відправка по Enter
  - Мінімалістичний дизайн

### 2. Backend
✅ **API Route** `/api/ai`
  - OpenAI API інтеграція (gpt-4o-mini)
  - JSON mode для структурованих відповідей
  - Завантаження пицц з SQLite
  - Context-aware (знає про кошик)
  - Error handling

### 3. Інтеграція
✅ Zustand store для управління станом
✅ Інтеграція з useCartStore
✅ Автоматичне додавання пицц в кошик
✅ Підключено в layout.tsx

## 📁 Створені файли

```
src/
├── app/
│   ├── api/ai/route.ts        ✓ API endpoint
│   └── layout.tsx             ✓ Оновлено
├── components/ai/
│   ├── ai-button.tsx          ✓ Floating кнопка
│   └── ai-chat.tsx            ✓ Чат інтерфейс
├── store/
│   └── ai.store.ts            ✓ Zustand store
└── types/
    └── ai.types.ts            ✓ TypeScript типи
```

## 🚀 Швидкий старт

### 1. Додайте OpenAI API ключ

Відредагуйте `.env`:

```env
OPENAI_API_KEY=sk-your-actual-key-here
```

Отримати ключ: https://platform.openai.com/api-keys

### 2. Запустіть проект

```bash
npm run dev
```

### 3. Відкрийте сайт

http://localhost:3000

Натисніть на фіолетову кнопку в правому нижньому куті!

## 💬 Приклади використання

### Рекомендації

- "Порадь мені піцу"
- "Що найдешевше?"
- "Які піци у вас є?"
- "Що найпопулярніше?"

### Додавання в кошик

- "Додай Маргариту в кошик"
- "Хочу Пепероні"
- "Замов мені Гавайську"

### Інформація про кошик

- "Що в моєму кошику?"
- "Скільки коштує мій замовлення?"

## 🎯 Як це працює

### Потік даних

```
User → AiChat → POST /api/ai → OpenAI API
                      ↓
                SQLite (pizzas)
                      ↓
              JSON Response
                      ↓
        if add_to_cart → useCartStore.addItem()
                      ↓
              Show message
```

### Типи відповідей AI

**Рекомендація:**
```json
{
  "action": "recommend",
  "text": "Рекомендую спробувати Маргариту..."
}
```

**Додавання в кошик:**
```json
{
  "action": "add_to_cart",
  "pizzaId": 1,
  "text": "Піца Маргарита додана в кошик!"
}
```

## 🛠️ API

### useAiStore

```tsx
import { useAiStore } from '@/store/ai.store';

const { 
  isAiOpen,    // boolean
  openAi,      // () => void
  closeAi,     // () => void
  toggleAi     // () => void
} = useAiStore();
```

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

## ⚙️ Налаштування

### Змінити модель AI

В `src/app/api/ai/route.ts`:

```typescript
model: 'gpt-4o-mini',  // Швидкий і дешевий
// або
model: 'gpt-4o',       // Потужніший
```

### Змінити температуру (креативність)

```typescript
temperature: 0.7,  // 0 = детермінований, 1 = креативний
```

### Змінити system prompt

Відредагуйте `systemPrompt` в `route.ts` для зміни поведінки AI.

## 🎨 Кастомізація UI

### Змінити колір кнопки

В `ai-button.tsx`:

```tsx
className="... from-purple-500 to-purple-700 ..."
// Змініть на інший колір, наприклад:
className="... from-blue-500 to-blue-700 ..."
```

### Змінити позицію кнопки

```tsx
className="fixed bottom-6 right-6 ..."
// Наприклад, ліворуч:
className="fixed bottom-6 left-6 ..."
```

## 🔒 Безпека

✅ API ключ зберігається в `.env` (не комітиться в git)
✅ OpenAI API викликається тільки на сервері
✅ Валідація вхідних даних
✅ Error handling

## 📊 Вартість

**gpt-4o-mini** - дуже дешевий:
- Input: $0.15 / 1M tokens
- Output: $0.60 / 1M tokens

Приблизно $0.0001 за одне повідомлення.

## ✨ Готово!

AI-асистент повністю інтегрований та готовий до використання!

Просто додайте свій OpenAI API ключ в `.env` та насолоджуйтесь 🚀
