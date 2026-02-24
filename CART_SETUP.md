# 🛒 Установка корзины

## 1. Установите Zustand

```bash
npm install zustand
```

## 2. Структура файлов

```
src/
├── store/
│   ├── cart.store.ts          # Zustand store для корзины
│   └── modal.store.ts         # Состояние модалки
├── types/
│   └── cart.types.ts          # Типы корзины
├── components/
│   ├── cart/
│   │   ├── cart-icon.tsx      # Иконка в header
│   │   ├── cart-modal.tsx     # Модальное окно
│   │   ├── cart-item.tsx      # Элемент корзины
│   │   └── add-to-cart-button.tsx
│   └── UI/
│       └── layout/
│           └── Navbar.tsx     # Обновлен с корзиной
└── app/
    └── page.tsx               # Пример использования
```

## 3. Как это работает

### Архитектура

1. **Zustand Store** (`cart.store.ts`):
   - Управление состоянием корзины
   - Автосохранение в localStorage через `persist` middleware
   - Методы: addItem, removeItem, updateQuantity, clearCart
   - Вычисляемые значения: getTotalPrice, getTotalItems

2. **Modal Store** (`modal.store.ts`):
   - Управление открытием/закрытием модалки
   - Простой state без persist

3. **React Portal** (`cart-modal.tsx`):
   - Рендер модалки вне DOM-иерархии
   - Блокировка скролла при открытии
   - Закрытие по Escape, клику вне модалки, кнопке X

4. **SSR-безопасность**:
   - `useEffect` + `mounted` флаг предотвращает hydration mismatch
   - Проверка `document` перед использованием Portal

### Использование

#### Добавление товара в корзину

```tsx
import { AddToCartButton } from '@/components/cart/add-to-cart-button';

<AddToCartButton 
  item={{
    id: 1,
    name: "Маргарита",
    price: 450,
    image: "/pizza.png"
  }}
/>
```

#### Иконка корзины (уже в Navbar)

```tsx
import { CartIcon } from '@/components/cart/cart-icon';

<CartIcon />
```

#### Модалка (уже в Navbar)

```tsx
import { CartModal } from '@/components/cart/cart-modal';

<CartModal />
```

## 4. Особенности реализации

✅ **React Portal** - модалка рендерится в `document.body`
✅ **Блокировка скролла** - `overflow: hidden` на body при открытии
✅ **Закрытие по Escape** - обработчик keydown
✅ **Клик вне модалки** - stopPropagation на контенте
✅ **SSR-safe** - mounted флаг + useEffect
✅ **localStorage** - автосохранение через Zustand persist
✅ **Типизация** - полная типизация TypeScript
✅ **Адаптивность** - TailwindCSS responsive классы
✅ **Анимации** - плавные переходы и zoom-in для badge
✅ **Accessibility** - aria-label на кнопках

## 5. API корзины

### useCartStore

```tsx
const { 
  items,              // CartItem[]
  addItem,            // (item: Omit<CartItem, 'quantity'>) => void
  removeItem,         // (id: number) => void
  updateQuantity,     // (id: number, quantity: number) => void
  clearCart,          // () => void
  getTotalPrice,      // () => number
  getTotalItems       // () => number
} = useCartStore();
```

### useModalStore

```tsx
const { 
  isCartOpen,         // boolean
  openCart,           // () => void
  closeCart,          // () => void
  toggleCart          // () => void
} = useModalStore();
```

## 6. Готово!

Корзина полностью интегрирована в ваш Navbar. Просто установите Zustand и все заработает.
