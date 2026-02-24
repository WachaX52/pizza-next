# 🎯 Simple & Clean Pizza Delivery UI

## Минималистичный дизайн без сложных эффектов

### ✨ ПРИНЦИПЫ ДИЗАЙНА

1. **Простота**: Никаких градиентов, glassmorphism, сложных анимаций
2. **Чистота**: Белый фон, один акцентный цвет
3. **Ясность**: Четкая иерархия, понятная структура
4. **Баланс**: 8px grid system, равномерные отступы

---

### 🎨 ДИЗАЙН-СИСТЕМА

#### Цвета
```css
--primary: #FF6B00        /* Единственный акцентный цвет */
--background: #FFFFFF     /* Белый фон */
--text-primary: #1A1A1A   /* Основной текст */
--text-secondary: #6B6B6B /* Вторичный текст */
--border: #E5E7EB         /* Границы */
```

#### Spacing (8px Grid)
```
8px   - Минимальный отступ
16px  - Стандартный отступ
24px  - Средний отступ
32px  - Большой отступ
48px  - Очень большой отступ
```

#### Typography
```
Font: Inter
H1: 36px (2.25rem) - font-bold
H3: 18px (1.125rem) - font-bold
Body: 14px (0.875rem) - font-normal
Small: 12px (0.75rem) - font-medium
```

#### Border Radius
```
6px  - Badges
8px  - Buttons
16px - Cards
```

#### Shadows
```
Card: 0 4px 12px rgba(0, 0, 0, 0.08)
None by default
```

---

### 📐 LAYOUT

#### Container
```
Max-width: 1200px
Padding: 24px
Centered: mx-auto
```

#### Grid
```tsx
grid-cols-1           // Mobile
sm:grid-cols-2        // Tablet
lg:grid-cols-3        // Desktop (3 cards per row)
gap-6                 // 24px gap
```

#### Header
```
Height: 64px (h-16)
Background: white
Border-bottom: 1px solid #E5E7EB
```

---

### 🧩 КОМПОНЕНТЫ

#### Header
```tsx
<header className="bg-white border-b border-gray-200">
  <div className="max-w-[1200px] mx-auto px-6">
    <div className="flex items-center justify-between h-16">
      {/* Logo | Navigation | Cart + Auth */}
    </div>
  </div>
</header>
```

**Особенности:**
- Простая граница снизу
- Фиксированная высота 64px
- Центрированный контейнер 1200px
- Минимальные отступы

#### Navigation
```tsx
<nav className="flex items-center gap-8">
  <Link className="text-[15px] font-medium">
    Піци
  </Link>
</nav>
```

**Особенности:**
- Простые текстовые ссылки
- Активная ссылка: оранжевый цвет
- Hover: оранжевый цвет
- Без фона, без подчеркиваний

#### Button
```tsx
<button className="btn-primary">
  Додати в кошик
</button>
```

**Стили:**
```css
.btn-primary {
  background: #FF6B00;
  color: white;
  font-weight: 600;
  padding: 12px 24px;
  border-radius: 8px;
  transition: opacity 0.2s;
}

.btn-primary:hover {
  opacity: 0.9;
}
```

**Особенности:**
- Плоский цвет (без градиента)
- Простой hover (opacity)
- Скругление 8px
- Без тени

#### Card
```tsx
<div className="card">
  <div className="relative aspect-4/3 bg-gray-50">
    <Image src={image} alt={name} fill />
  </div>
  <div className="p-6">
    <h3>{name}</h3>
    <p>{description}</p>
    <div className="flex items-center justify-between">
      <span>{price} ₴</span>
      <button>Додати</button>
    </div>
  </div>
</div>
```

**Стили:**
```css
.card {
  background: white;
  border: 1px solid #E5E7EB;
  border-radius: 16px;
  overflow: hidden;
  transition: box-shadow 0.2s;
}

.card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}
```

**Особенности:**
- Тонкая граница
- Тень только на hover
- Прямоугольное изображение (4:3)
- Равная высота всех карточек
- Flexbox для выравнивания

#### Badge
```tsx
<span className="badge badge-new">
  Новинка
</span>
```

**Стили:**
```css
.badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
}

.badge-new {
  background: #8B5CF6;
  color: white;
}
```

**Особенности:**
- Плоский цвет
- Маленький размер
- Uppercase текст
- Без тени

---

### 🎭 ЭФФЕКТЫ

#### Transitions
```css
/* Только простые переходы */
transition: opacity 0.2s ease;
transition: box-shadow 0.2s ease;
transition: color 0.2s ease;
```

#### Hover States
```css
/* Кнопка */
.btn-primary:hover {
  opacity: 0.9;
}

/* Карточка */
.card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

/* Ссылка */
a:hover {
  color: #FF6B00;
}
```

**Правила:**
- Никаких transform
- Никаких scale
- Только opacity и box-shadow
- Быстрые переходы (0.2s)

---

### 📱 АДАПТИВНОСТЬ

#### Breakpoints
```
sm: 640px   - 2 колонки
lg: 1024px  - 3 колонки
```

#### Mobile
```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
```

#### Header Mobile
```tsx
<button className="md:hidden">
  {/* Burger menu */}
</button>
```

---

### ✅ ЧЕКЛИСТ ПРОСТОГО ДИЗАЙНА

- [x] Белый фон
- [x] Один акцентный цвет (#FF6B00)
- [x] Без градиентов
- [x] Без glassmorphism
- [x] Без сложных анимаций
- [x] Простые тени (только на hover)
- [x] 8px grid system
- [x] Inter font
- [x] Равная высота карточек
- [x] 3 колонки на desktop
- [x] Прямоугольные изображения (4:3)
- [x] Простые кнопки (плоский цвет)
- [x] Минимальные transitions
- [x] Четкая иерархия
- [x] Центрированный контейнер 1200px

---

### 🎯 РЕЗУЛЬТАТ

Получился чистый минималистичный дизайн:

✨ **Простота:**
- Белый фон
- Один цвет
- Плоские элементы
- Минимум эффектов

📐 **Структура:**
- 8px grid
- 1200px container
- 3 колонки
- Равные карточки

🎨 **Стиль:**
- Inter font
- Четкая типографика
- Сбалансированные отступы
- Профессиональный вид

⚡ **Производительность:**
- Быстрые transitions
- Минимум CSS
- Нет сложных эффектов
- Оптимальная загрузка

Дизайн готов к production и идеально подходит для коммерческого использования!
