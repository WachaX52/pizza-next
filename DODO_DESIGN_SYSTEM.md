# 🍕 Dodo-Style Design System

## Реализованный дизайн в стиле Dodo Pizza

### 1. ДИЗАЙН-СИСТЕМА

#### Цветовая палитра
```css
--primary: #FF6900          /* Оранжевый акцент (кнопки, активные элементы) */
--primary-hover: #E85D00    /* Hover состояние */
--background: #F5F5F5       /* Светлый фон страницы */
--surface: #FFFFFF          /* Белые карточки */
--text-primary: #191919     /* Основной текст */
--text-secondary: #6B6B6B   /* Вторичный текст */
--text-muted: #A5A5A5       /* Приглушенный текст */
--border: #E0E0E0           /* Границы */
```

#### Бейджи
```css
--badge-new: #7B61FF        /* Новинка (фиолетовый) */
--badge-updated: #FF6900    /* Обновили (оранжевый) */
--badge-bonus: #00A896      /* Бонусы (бирюзовый) */
```

#### Spacing
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px

#### Border Radius
- sm: 8px
- md: 16px (основной для карточек)
- lg: 24px
- full: 9999px (круглые элементы)

#### Shadows
```css
sm: 0 2px 8px rgba(0, 0, 0, 0.08)    /* Карточки по умолчанию */
md: 0 4px 12px rgba(0, 0, 0, 0.12)   /* Hover состояние */
lg: 0 8px 24px rgba(0, 0, 0, 0.12)   /* Модальные окна */
```

#### Typography
- Font Family: System fonts (-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto)
- Заголовки: font-bold
- Основной текст: font-medium
- Вторичный текст: font-normal

---

### 2. КОМПОНЕНТЫ

#### Header (Sticky)
**Файл:** `src/components/layout/Header.tsx`

**Особенности:**
- Sticky позиционирование
- Тень при скролле
- Адаптивное меню (бургер на мобильных)
- Активная категория выделена оранжевым
- Плавные hover-эффекты

**Desktop:**
- Логотип слева
- Горизонтальное меню категорий
- Корзина и профиль справа

**Mobile:**
- Бургер-меню
- Выезжающее меню с анимацией
- Кнопки авторизации в меню

---

#### PizzaCard
**Файл:** `src/components/pizza/PizzaCard.tsx`

**Структура:**
1. Круглое изображение пиццы (aspect-square)
2. Бейдж (новинка/обновили/бонусы) - опционально
3. Название (line-clamp-1)
4. Описание (line-clamp-2, min-height для одинаковой высоты)
5. Цена с префиксом "від"
6. Кнопка "Выбрать"

**Эффекты:**
- Hover: scale(1.05) на изображении
- Hover: translateY(-4px) + увеличенная тень на карточке
- Transition: 0.3s ease

---

#### Cookie Bar
**Файл:** `src/components/common/CookieBar.tsx`

**Особенности:**
- Fixed bottom позиционирование
- Белый фон с тенью
- Анимация появления (slide-up)
- Кнопки "Відхилити" и "Прийняти"
- Сохранение в localStorage

---

### 3. СЕТКА И АДАПТИВНОСТЬ

#### Grid Layout
```tsx
grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8
```

**Breakpoints:**
- Mobile: 1 колонка (< 640px)
- Tablet: 2 колонки (640px - 1024px)
- Desktop: 3 колонки (1024px - 1280px)
- Large Desktop: 4 колонки (> 1280px)

**Container:**
- max-width: 1280px
- padding: px-4 sm:px-6
- margin: mx-auto (центрирование)

---

### 4. КНОПКИ

#### Primary Button
```css
.btn-primary {
  background: var(--primary);
  color: white;
  font-weight: 600;
  padding: 0.75rem 1.5rem;
  border-radius: 1rem;
  transition: all 0.2s ease;
}

.btn-primary:hover {
  background: var(--primary-hover);
  box-shadow: 0 4px 12px rgba(255, 105, 0, 0.3);
}
```

#### Secondary Button
```css
.btn-secondary {
  background: white;
  color: var(--primary);
  font-weight: 600;
  padding: 0.75rem 1.5rem;
  border-radius: 1rem;
  border: 1px solid var(--border);
}

.btn-secondary:hover {
  border-color: var(--primary);
  background: #FFF5F0;
}
```

---

### 5. КАРТОЧКИ

```css
.card {
  background: var(--surface);
  border-radius: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.card:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  transform: translateY(-4px);
}
```

---

### 6. АНИМАЦИИ

```css
@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slide-up {
  from {
    transform: translateY(10px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@keyframes scale-in {
  from {
    transform: scale(0.95);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
```

**Использование:**
- `.animate-fade-in` - плавное появление
- `.animate-slide-up` - появление снизу
- `.animate-scale-in` - масштабирование

---

### 7. СТРАНИЦЫ

#### Главная (Піци)
**Файл:** `src/app/page.tsx`
- Заголовок с количеством пицц
- Сетка 4 колонки (адаптивная)
- Бейджи на первых 3 пиццах

#### Напої
**Файл:** `src/app/drinks/page.tsx`
- Аналогичная структура
- Бейдж с объемом (volume) на изображении

#### Акції
**Файл:** `src/app/promotions/page.tsx`
- Сетка 2 колонки
- Большие карточки с изображениями
- Бейдж со скидкой

---

### 8. MOBILE-FIRST ПОДХОД

#### Принципы:
1. Базовые стили для мобильных
2. Постепенное добавление для больших экранов
3. Нет горизонтального скролла
4. Удобные зоны нажатия (min 44x44px)
5. Адаптивные изображения (next/image)

#### Пример:
```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
```

---

### 9. ОПТИМИЗАЦИЯ

#### Изображения:
- Использование next/image
- Lazy loading
- Responsive sizes
- WebP формат (автоматически)

#### Производительность:
- CSS transitions вместо animations где возможно
- will-change для анимируемых элементов
- Минимальное количество re-renders

---

### 10. ACCESSIBILITY

- Семантические HTML теги
- aria-label для иконок
- Keyboard navigation
- Focus states
- Контрастность текста (WCAG AA)

---

## ИТОГ

Реализован современный дизайн в стиле Dodo Pizza 2025:
✅ Светлая тема с оранжевым акцентом
✅ Круглые изображения пицц
✅ Sticky header с адаптивным меню
✅ Карточки с hover-эффектами
✅ Бейджи (новинка, обновили, бонусы)
✅ Cookie bar
✅ AI чат кнопка
✅ Mobile-first адаптивность
✅ Production-ready код
✅ Оптимизированные изображения
✅ Плавные анимации

Дизайн полностью готов к использованию и соответствует современным стандартам food delivery сервисов.
