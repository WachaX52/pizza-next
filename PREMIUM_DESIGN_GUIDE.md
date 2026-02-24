# 🎨 Premium Pizza Delivery UI Design

## Современный премиум дизайн в стиле Apple/Dodo Pizza 2025

### ✨ КЛЮЧЕВЫЕ ОСОБЕННОСТИ

#### 1. Glassmorphism Header
- **Backdrop blur**: 12px с saturate(180%)
- **Прозрачность**: rgba(255, 255, 255, 0.8)
- **Динамическая тень**: увеличивается при скролле
- **Плавные переходы**: 300ms cubic-bezier

#### 2. Premium Typography
- **Шрифт**: Inter (Google Fonts)
- **Font features**: cv02, cv03, cv04, cv11
- **Letter spacing**: -0.011em (Apple-style)
- **Размеры**:
  - H1: 48px (3rem) - tracking-tight
  - Body: 15px - font-medium
  - Small: 12px - uppercase tracking-wide

#### 3. Улучшенные Тени
```css
Card Default: 0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.03)
Card Hover: 0 12px 24px rgba(0,0,0,0.08), 0 4px 8px rgba(0,0,0,0.04)
Button: 0 4px 12px rgba(255,105,0,0.15)
Button Hover: 0 8px 20px rgba(255,105,0,0.25)
```

#### 4. Градиенты
- **Primary Button**: linear-gradient(135deg, #FF6900 0%, #FF8534 100%)
- **Active Nav**: linear-gradient(to-br, #FFF5F0, #FFE8D9)
- **Badges**: 
  - New: linear-gradient(135deg, #8B5CF6, #A78BFA)
  - Updated: linear-gradient(135deg, #FF6900, #FF8534)
  - Bonus: linear-gradient(135deg, #10B981, #34D399)

#### 5. Микро-взаимодействия

**Кнопки:**
```css
- Hover: translateY(-2px) + увеличенная тень
- Active: translateY(0)
- Gradient overlay на hover
- Transition: cubic-bezier(0.4, 0, 0.2, 1)
```

**Карточки:**
```css
- Hover: translateY(-6px)
- Scale изображения: 1.1 (700ms ease-out)
- Появление белой линии сверху
- Изменение border-color на оранжевый
```

**Навигация:**
```css
- Активная категория: градиентный фон + полоска снизу
- Hover: мягкий серый фон
- Transition: 300ms на всех элементах
```

---

### 🎯 ДИЗАЙН-СИСТЕМА

#### Цвета
```css
--primary: #FF6900           /* Основной оранжевый */
--primary-hover: #E85D00     /* Hover состояние */
--primary-light: #FFF5F0     /* Светлый фон для активных элементов */
--background: #FAFAFA        /* Фон страницы */
--surface: #FFFFFF           /* Карточки */
--text-primary: #1A1A1A      /* Основной текст */
--text-secondary: #6B6B6B    /* Вторичный текст */
--text-muted: #9CA3AF        /* Приглушенный текст */
--border: #E5E7EB            /* Границы */
```

#### Spacing (8pt Grid)
```
4px  (0.5 unit)
8px  (1 unit)
16px (2 units)
24px (3 units)
32px (4 units)
48px (6 units)
64px (8 units)
```

#### Border Radius
```
10px  - Badges
16px  - Buttons
20px  - Cards (основной)
24px  - Large cards
```

#### Transitions
```css
Fast: 200ms ease
Normal: 300ms cubic-bezier(0.4, 0, 0.2, 1)
Slow: 400ms cubic-bezier(0.4, 0, 0.2, 1)
Image: 700ms ease-out
```

---

### 📐 LAYOUT

#### Container
```
Max-width: 1440px (увеличено с 1280px)
Padding: 24px (mobile) → 32px (desktop)
```

#### Grid
```tsx
grid-cols-1           // Mobile (< 640px)
sm:grid-cols-2        // Tablet (640px+)
lg:grid-cols-3        // Desktop (1024px+)
xl:grid-cols-4        // Large (1280px+)
gap-6 lg:gap-8        // 24px → 32px
```

#### Header
```
Height: 72px (увеличено с 64px)
Glassmorphism: backdrop-blur-sm
Sticky: top-0 z-50
```

---

### 🎨 КОМПОНЕНТЫ

#### Premium Button
```tsx
<button className="btn-primary">
  // Градиентный фон
  // Тень с цветом кнопки
  // Gradient overlay на hover
  // Плавная анимация
</button>
```

**Особенности:**
- Градиент 135deg
- Box-shadow с цветом кнопки
- Pseudo-element ::before для overlay
- Transform на hover

#### Premium Card
```tsx
<div className="card card-hover">
  // Двойная тень
  // Тонкая граница
  // Gradient фон для изображения
  // Белая линия сверху на hover
</div>
```

**Особенности:**
- Двойная тень (основная + мягкая)
- Border 1px rgba(0,0,0,0.04)
- Pseudo-element для эффекта света
- Transform: translateY(-6px) на hover

#### Glassmorphism Header
```tsx
<header className="glass">
  // backdrop-filter: blur(12px)
  // background: rgba(255,255,255,0.8)
  // border: 1px solid rgba(255,255,255,0.3)
</header>
```

#### Premium Badge
```tsx
<span className="badge badge-new">
  // Градиентный фон
  // Backdrop-filter: blur(8px)
  // Box-shadow
  // Uppercase + letter-spacing
</span>
```

---

### 🎭 АНИМАЦИИ

#### Появление карточек
```css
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

#### Hover эффекты
```css
/* Карточка */
.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 24px rgba(0,0,0,0.08);
}

/* Изображение */
.card img {
  transition: transform 700ms ease-out;
}
.card:hover img {
  transform: scale(1.1);
}

/* Кнопка */
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(255,105,0,0.25);
}
```

---

### 📱 АДАПТИВНОСТЬ

#### Breakpoints
```
sm: 640px   - Tablet
md: 768px   - Tablet landscape
lg: 1024px  - Desktop
xl: 1280px  - Large desktop
2xl: 1536px - Extra large
```

#### Mobile-First
```tsx
// Базовые стили для мобильных
className="text-base"

// Добавление для больших экранов
className="text-base lg:text-lg"
```

#### Touch Targets
- Минимум 44x44px
- Padding: 12px минимум
- Gap между элементами: 8px+

---

### ✅ ЧЕКЛИСТ ПРЕМИУМ ДИЗАЙНА

- [x] Inter font с font-features
- [x] Glassmorphism header
- [x] Двойные тени на карточках
- [x] Градиенты на кнопках и бейджах
- [x] Cubic-bezier transitions
- [x] Hover эффекты с transform
- [x] Backdrop-filter blur
- [x] Мягкие градиентные фоны
- [x] Увеличенный spacing (8pt grid)
- [x] Улучшенная типографика
- [x] Микро-взаимодействия
- [x] Плавные анимации (700ms для изображений)
- [x] Gradient overlays
- [x] Тени с цветом элемента
- [x] Тонкие границы (1px)

---

### 🎯 РЕЗУЛЬТАТ

Получился современный премиум дизайн уровня 2025 года:

✨ **Визуальное качество:**
- Glassmorphism эффекты
- Мягкие градиенты
- Двойные тени
- Плавные анимации

🎨 **Детали:**
- Inter font с оптимизацией
- Cubic-bezier transitions
- Gradient overlays
- Backdrop blur

💎 **Премиум ощущение:**
- Apple-like clarity
- Smooth micro-interactions
- Elegant hover effects
- Professional spacing

🚀 **Производительность:**
- Оптимизированные transitions
- GPU-accelerated transforms
- Efficient animations
- Minimal repaints

Дизайн полностью готов к production и соответствует высшим стандартам современных food delivery сервисов!
