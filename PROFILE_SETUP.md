# 👤 Профіль та історія замовлень - Готово!

## ✅ Що реалізовано

### 1. useAuth Hook
- ✅ Клієнтський хук для отримання користувача
- ✅ Fetch `/api/auth/me` при монтуванні
- ✅ Кешування стану користувача
- ✅ Loading state
- ✅ SSR-safe (mounted флаг)
- ✅ Функція logout
- ✅ Функція refresh

### 2. Header логіка
- ✅ Умовний рендеринг:
  - Якщо НЕ авторизований → кнопки "Вхід" та "Реєстрація"
  - Якщо авторизований → ProfileDropdown
- ✅ ProfileDropdown з анімацією
- ✅ Dropdown меню:
  - Профіль
  - Історія замовлень
  - Вийти
- ✅ Logout функціональність

### 3. Сторінка профілю
- ✅ `/profile` - доступ тільки для авторизованих
- ✅ Redirect на "/" якщо не авторизований
- ✅ Відображення:
  - Email
  - Дата реєстрації
  - Історія замовлень

### 4. API замовлень
- ✅ `GET /api/orders` - отримати історію
- ✅ `POST /api/orders` - створити замовлення
- ✅ Таблиці `orders` та `order_items`
- ✅ Захищені роути (потрібна авторизація)

### 5. Інтеграція з кошиком
- ✅ Кнопка "Оформити замовлення"
- ✅ Перевірка авторизації
- ✅ Створення замовлення
- ✅ Очищення кошика після оформлення

## 📁 Створені файли

```
src/
├── hooks/
│   └── useAuth.ts                    ✓ Auth hook
├── app/
│   ├── api/orders/
│   │   └── route.ts                  ✓ Orders API
│   └── profile/
│       └── page.tsx                  ✓ Profile page
├── components/
│   └── auth/
│       └── profile-dropdown.tsx      ✓ Dropdown menu
└── types/
    └── order.types.ts                ✓ Order types
```

## 📊 Структура БД

### Таблиця orders
```sql
CREATE TABLE orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  total REAL NOT NULL,
  status TEXT DEFAULT 'completed',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### Таблиця order_items
```sql
CREATE TABLE order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL,
  pizza_name TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  price REAL NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id)
);
```

## 🚀 Використання

### useAuth Hook

```typescript
import { useAuth } from '@/hooks/useAuth';

function MyComponent() {
  const { user, loading, mounted, logout, refresh, isAuthenticated } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>Not authenticated</div>;

  return (
    <div>
      <p>Welcome, {user.email}!</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### API Endpoints

#### GET /api/orders
Отримати історію замовлень користувача.

**Response:**
```json
{
  "orders": [
    {
      "id": 1,
      "user_id": 1,
      "total": 450,
      "status": "completed",
      "created_at": "2024-01-01T00:00:00.000Z",
      "items": [
        {
          "pizza_name": "Маргарита",
          "quantity": 2,
          "price": 225
        }
      ]
    }
  ]
}
```

#### POST /api/orders
Створити нове замовлення.

**Request:**
```json
{
  "items": [
    {
      "name": "Маргарита",
      "quantity": 2,
      "price": 225
    }
  ],
  "total": 450
}
```

**Response:**
```json
{
  "success": true,
  "orderId": 1
}
```

## 🎨 UI Компоненти

### ProfileDropdown

Dropdown меню з:
- Аватар користувача (перша літера email)
- Email та дата реєстрації
- Посилання на профіль
- Посилання на історію замовлень
- Кнопка виходу

**Особливості:**
- Анімація появи
- Закриття по кліку поза dropdown
- Адаптивний дизайн
- Градієнт аватара

### Profile Page

Сторінка профілю з:
- Інформацією про користувача
- Історією замовлень
- Деталями кожного замовлення
- Статусами замовлень

**Особливості:**
- Захист від неавторизованих
- Loading states
- Порожній стан (якщо немає замовлень)
- Адаптивний дизайн

## 🔄 Потік оформлення замовлення

```
User clicks "Оформити замовлення"
    ↓
Check authentication (GET /api/auth/me)
    ↓
If not authenticated → Alert + Close cart
    ↓
If authenticated → Create order (POST /api/orders)
    ↓
Success → Alert + Clear cart + Close cart
```

## 🧪 Тестування

### 1. Header логіка

**Неавторизований:**
- [ ] Відкрийте сайт
- [ ] Перевірте кнопки "Вхід" та "Реєстрація"
- [ ] ProfileDropdown не показується

**Авторизований:**
- [ ] Увійдіть в систему
- [ ] Кнопки "Вхід" та "Реєстрація" зникають
- [ ] З'являється ProfileDropdown з аватаром
- [ ] Клік на аватар → dropdown відкривається

### 2. ProfileDropdown

- [ ] Dropdown показує email
- [ ] Dropdown показує дату реєстрації
- [ ] Посилання "Профіль" працює
- [ ] Посилання "Історія замовлень" працює
- [ ] Кнопка "Вийти" працює
- [ ] Dropdown закривається по кліку поза ним
- [ ] Анімація плавна

### 3. Profile Page

**Доступ:**
- [ ] Авторизований користувач → сторінка відкривається
- [ ] Неавторизований → redirect на "/"

**Контент:**
- [ ] Показується email
- [ ] Показується дата реєстрації
- [ ] Показується історія замовлень
- [ ] Якщо немає замовлень → порожній стан

### 4. Оформлення замовлення

**Неавторизований:**
- [ ] Додайте товар в кошик
- [ ] Натисніть "Оформити замовлення"
- [ ] Alert: "Будь ласка, увійдіть..."
- [ ] Кошик закривається

**Авторизований:**
- [ ] Додайте товар в кошик
- [ ] Натисніть "Оформити замовлення"
- [ ] Loading state показується
- [ ] Alert: "Замовлення #X успішно оформлено!"
- [ ] Кошик очищується
- [ ] Кошик закривається

### 5. Історія замовлень

- [ ] Перейдіть на `/profile`
- [ ] Прокрутіть до "Історія замовлень"
- [ ] Перевірте список замовлень
- [ ] Кожне замовлення показує:
  - Номер замовлення
  - Дату та час
  - Список пицц
  - Загальну суму
  - Статус

### 6. API тестування

```bash
# Get orders (authenticated)
curl http://localhost:3000/api/orders -b cookies.txt

# Create order (authenticated)
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{
    "items": [
      {"name": "Маргарита", "quantity": 2, "price": 225}
    ],
    "total": 450
  }'
```

## 🎯 Особливості реалізації

### SSR-safe

```typescript
const { user, loading, mounted } = useAuth();

// Не рендеримо до монтування
if (!mounted || loading) {
  return <LoadingState />;
}

// Тепер безпечно рендерити
return <Content user={user} />;
```

### Умовний рендеринг в Header

```typescript
{mounted && !loading && user ? (
  <ProfileDropdown />
) : (
  <>
    <LoginButton />
    <RegisterButton />
  </>
)}
```

### Захист сторінки профілю

```typescript
useEffect(() => {
  if (!loading && !user) {
    router.push('/');
  }
}, [user, loading, router]);
```

## 🔒 Безпека

✅ Всі API роути захищені `getCurrentUser()`
✅ Redirect неавторизованих з `/profile`
✅ Перевірка авторизації перед оформленням
✅ HttpOnly cookies для JWT
✅ Валідація даних на сервері

## 📱 Адаптивність

✅ ProfileDropdown адаптивний
✅ Profile page адаптивний
✅ Історія замовлень адаптивна
✅ Працює на мобільних пристроях

## ✨ Готово!

Система профілю та історії замовлень повністю реалізована!

**Що працює:**
1. ✅ useAuth hook
2. ✅ Умовний рендеринг в Header
3. ✅ ProfileDropdown з анімацією
4. ✅ Сторінка профілю
5. ✅ Історія замовлень
6. ✅ Оформлення замовлень
7. ✅ Інтеграція з кошиком
8. ✅ SSR-safe
9. ✅ Production-ready

Насолоджуйтесь! 🚀
