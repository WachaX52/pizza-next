# 🔐 Аутентифікація - Інструкція

## ✅ Що реалізовано

### 1. База даних
- ✅ Таблиця `users` в SQLite
- ✅ Поля: id, email, password (bcrypt hash), created_at
- ✅ Автоматична міграція при першому запуску

### 2. API Routes
- ✅ `POST /api/auth/register` - Реєстрація
- ✅ `POST /api/auth/login` - Авторизація + JWT cookie
- ✅ `POST /api/auth/logout` - Вихід
- ✅ `GET /api/auth/me` - Поточний користувач

### 3. Безпека
- ✅ Паролі хешуються через bcrypt (10 rounds)
- ✅ JWT токени в HttpOnly cookies
- ✅ Термін дії токена: 7 днів
- ✅ Валідація email та пароля
- ✅ Захист від XSS (HttpOnly cookies)

### 4. Інтеграція
- ✅ Форми login/register оновлені
- ✅ Fetch API з credentials: 'include'
- ✅ Loading states
- ✅ Error handling

## 📁 Структура файлів

```
src/
├── app/
│   ├── api/auth/
│   │   ├── register/route.ts    ✓ Реєстрація
│   │   ├── login/route.ts       ✓ Авторизація
│   │   ├── logout/route.ts      ✓ Вихід
│   │   └── me/route.ts          ✓ Поточний користувач
│   └── forms/
│       ├── login.form.tsx       ✓ Оновлено
│       └── registration.form.tsx ✓ Оновлено
├── lib/
│   ├── auth/
│   │   ├── jwt.ts               ✓ JWT функції
│   │   ├── password.ts          ✓ bcrypt функції
│   │   ├── validation.ts        ✓ Валідація
│   │   └── middleware.ts        ✓ getCurrentUser()
│   └── db/
│       └── auth.ts              ✓ БД функції
└── types/
    └── auth.types.ts            ✓ TypeScript типи
```

## 🚀 Використання

### 1. Налаштуйте JWT Secret

Відредагуйте `.env`:

```env
JWT_SECRET=your-super-secret-jwt-key-change-in-production
```

⚠️ **ВАЖЛИВО:** Згенеруйте безпечний ключ для production!

Приклад генерації:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 2. Запустіть проект

```bash
npm run dev
```

База даних та таблиця `users` створяться автоматично.

## 📖 API Документація

### POST /api/auth/register

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (Success):**
```json
{
  "success": true
}
```

**Response (Error):**
```json
{
  "error": "User with this email already exists"
}
```

**Валідація:**
- Email: валідний формат
- Password: мінімум 6 символів

---

### POST /api/auth/login

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (Success):**
```json
{
  "success": true
}
```

**Side Effect:**
- Встановлює HttpOnly cookie `auth_token`
- Термін дії: 7 днів

**Response (Error):**
```json
{
  "error": "Invalid email or password"
}
```

---

### POST /api/auth/logout

**Response:**
```json
{
  "success": true
}
```

**Side Effect:**
- Видаляє cookie `auth_token`

---

### GET /api/auth/me

**Response (Authorized):**
```json
{
  "user": {
    "id": 1,
    "email": "user@example.com",
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

**Response (Unauthorized):**
```json
{
  "error": "Unauthorized"
}
```
Status: 401

## 🔧 Middleware

### getCurrentUser()

Використовується для перевірки авторизації:

```typescript
import { getCurrentUser } from '@/lib/auth/middleware';

export async function GET() {
  const user = await getCurrentUser();
  
  if (!user) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }
  
  // User is authenticated
  return NextResponse.json({ user });
}
```

### requireAuth()

Викидає помилку, якщо користувач не авторизований:

```typescript
import { getCurrentUser, requireAuth } from '@/lib/auth/middleware';

export async function POST() {
  const user = await getCurrentUser();
  requireAuth(user); // Throws if user is null
  
  // User is authenticated
  return NextResponse.json({ success: true });
}
```

## 💻 Приклади використання

### Клієнтський код

#### Реєстрація

```typescript
const response = await fetch('/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  credentials: 'include',
  body: JSON.stringify({
    email: 'user@example.com',
    password: 'password123',
  }),
});

const result = await response.json();

if (result.success) {
  console.log('Registration successful!');
} else {
  console.error(result.error);
}
```

#### Авторизація

```typescript
const response = await fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  credentials: 'include',
  body: JSON.stringify({
    email: 'user@example.com',
    password: 'password123',
  }),
});

const result = await response.json();

if (result.success) {
  console.log('Login successful!');
  window.location.reload(); // Refresh to update UI
} else {
  console.error(result.error);
}
```

#### Вихід

```typescript
const response = await fetch('/api/auth/logout', {
  method: 'POST',
  credentials: 'include',
});

const result = await response.json();

if (result.success) {
  window.location.reload();
}
```

#### Перевірка авторизації

```typescript
const response = await fetch('/api/auth/me', {
  credentials: 'include',
});

if (response.ok) {
  const { user } = await response.json();
  console.log('Current user:', user);
} else {
  console.log('Not authenticated');
}
```

## 🔒 Безпека

### Що реалізовано:

✅ **Bcrypt hashing** - Паролі хешуються з 10 rounds
✅ **HttpOnly cookies** - Захист від XSS атак
✅ **JWT токени** - Підписані секретним ключем
✅ **Валідація** - Email та пароль перевіряються
✅ **Secure flag** - В production cookies передаються тільки через HTTPS
✅ **SameSite** - Захист від CSRF атак

### Рекомендації для production:

1. **JWT_SECRET** - Використовуйте криптографічно безпечний ключ
2. **HTTPS** - Обов'язково використовуйте HTTPS
3. **Rate limiting** - Додайте обмеження запитів
4. **Email verification** - Додайте підтвердження email
5. **Password reset** - Додайте відновлення пароля
6. **2FA** - Розгляньте двофакторну аутентифікацію

## 🧪 Тестування

### 1. Реєстрація

1. Відкрийте модалку реєстрації
2. Введіть email та пароль (мін. 6 символів)
3. Натисніть "Зареєструватися"
4. Перевірте успішне повідомлення

### 2. Авторизація

1. Відкрийте модалку входу
2. Введіть email та пароль
3. Натисніть "Увійти"
4. Сторінка перезавантажиться

### 3. Перевірка cookie

1. Відкрийте DevTools (F12)
2. Application → Cookies
3. Знайдіть `auth_token`
4. Перевірте HttpOnly flag

### 4. API тестування

```bash
# Реєстрація
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Авторизація
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}' \
  -c cookies.txt

# Поточний користувач
curl http://localhost:3000/api/auth/me -b cookies.txt

# Вихід
curl -X POST http://localhost:3000/api/auth/logout -b cookies.txt
```

## 🐛 Troubleshooting

### Cookie не встановлюється

- Перевірте `credentials: 'include'` в fetch
- Перевірте, що API route встановлює cookie правильно
- Перевірте DevTools → Network → Response Headers

### JWT_SECRET не знайдено

- Перевірте `.env` файл
- Перезапустіть сервер після зміни `.env`

### Помилка "User already exists"

- Користувач з таким email вже зареєстрований
- Використовуйте інший email або видаліть користувача з БД

### База даних не створюється

- Перевірте права доступу до папки проекту
- Перевірте, що `database.db` може бути створений

## 📊 Структура БД

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Приклад запиту

```sql
-- Переглянути всіх користувачів
SELECT id, email, created_at FROM users;

-- Видалити користувача
DELETE FROM users WHERE email = 'test@example.com';
```

## ✨ Готово!

Система аутентифікації повністю реалізована та готова до використання!

**Наступні кроки:**
1. Додайте JWT_SECRET в `.env`
2. Протестуйте реєстрацію та вхід
3. Додайте захищені роути (опціонально)
4. Додайте email verification (опціонально)
