# ✅ Чеклист аутентифікації

## Перед запуском

### 1. Пакети встановлені
```bash
npm install
```

Перевірте:
- ✅ bcrypt
- ✅ jsonwebtoken
- ✅ @types/bcrypt
- ✅ @types/jsonwebtoken

### 2. .env налаштований
```env
JWT_SECRET=your-super-secret-jwt-key-change-in-production
```

⚠️ **ВАЖЛИВО:** Змініть на безпечний ключ!

Згенерувати:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Тестування реєстрації

### 1. UI тест
- [ ] Відкрийте сайт
- [ ] Натисніть "Реєстрація"
- [ ] Введіть email (валідний формат)
- [ ] Введіть пароль (мін. 6 символів)
- [ ] Підтвердіть пароль
- [ ] Натисніть "Зареєструватися"
- [ ] Перевірте успішне повідомлення

### 2. Валідація
- [ ] Спробуйте невалідний email → помилка
- [ ] Спробуйте короткий пароль (< 6) → помилка
- [ ] Спробуйте різні паролі → помилка "Паролі не співпадають"
- [ ] Спробуйте зареєструватись двічі → помилка "User already exists"

### 3. База даних
- [ ] Відкрийте `database.db` (SQLite viewer)
- [ ] Перевірте таблицю `users`
- [ ] Перевірте, що пароль хешований (не plaintext)
- [ ] Перевірте поле `created_at`

### 4. API тест
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```
- [ ] Статус 200
- [ ] Response: `{"success":true}`

## Тестування авторизації

### 1. UI тест
- [ ] Натисніть "Вхід"
- [ ] Введіть email
- [ ] Введіть пароль
- [ ] Натисніть "Увійти"
- [ ] Сторінка перезавантажується
- [ ] Модалка закривається

### 2. Cookie
- [ ] Відкрийте DevTools (F12)
- [ ] Application → Cookies → http://localhost:3000
- [ ] Знайдіть `auth_token`
- [ ] Перевірте HttpOnly flag ✓
- [ ] Перевірте SameSite: Lax
- [ ] Перевірте Max-Age: 604800 (7 днів)

### 3. Невалідні дані
- [ ] Невірний email → "Invalid email or password"
- [ ] Невірний пароль → "Invalid email or password"
- [ ] Порожні поля → "Email and password are required"

### 4. API тест
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}' \
  -c cookies.txt -v
```
- [ ] Статус 200
- [ ] Response: `{"success":true}`
- [ ] Header: `Set-Cookie: auth_token=...`

## Тестування поточного користувача

### 1. API тест (авторизований)
```bash
curl http://localhost:3000/api/auth/me -b cookies.txt
```
- [ ] Статус 200
- [ ] Response містить `user` об'єкт
- [ ] Поля: id, email, created_at
- [ ] Немає поля `password`

### 2. API тест (неавторизований)
```bash
curl http://localhost:3000/api/auth/me
```
- [ ] Статус 401
- [ ] Response: `{"error":"Unauthorized"}`

### 3. UI тест
- [ ] Авторизуйтесь
- [ ] Відкрийте консоль браузера
- [ ] Виконайте:
```javascript
fetch('/api/auth/me', { credentials: 'include' })
  .then(r => r.json())
  .then(console.log)
```
- [ ] Перевірте об'єкт `user`

## Тестування виходу

### 1. UI тест
- [ ] Авторизуйтесь
- [ ] Натисніть "Вийти" (якщо є UserMenu)
- [ ] Сторінка перезавантажується
- [ ] Cookie видалено

### 2. Cookie
- [ ] DevTools → Application → Cookies
- [ ] `auth_token` відсутній

### 3. API тест
```bash
curl -X POST http://localhost:3000/api/auth/logout -b cookies.txt -c cookies.txt
```
- [ ] Статус 200
- [ ] Response: `{"success":true}`
- [ ] Cookie видалено з `cookies.txt`

### 4. Перевірка
```bash
curl http://localhost:3000/api/auth/me -b cookies.txt
```
- [ ] Статус 401 (неавторизований)

## Тестування захищених роутів

### 1. Приклад роуту
```bash
# Без авторизації
curl http://localhost:3000/api/protected/example

# З авторизацією
curl http://localhost:3000/api/protected/example -b cookies.txt
```
- [ ] Без cookie: 401
- [ ] З cookie: 200 + дані

### 2. Створіть свій захищений роут
```typescript
// src/app/api/test/route.ts
import { getCurrentUser } from '@/lib/auth/middleware';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json({ message: 'Success', user });
}
```
- [ ] Протестуйте без авторизації → 401
- [ ] Протестуйте з авторизацією → 200

## Тестування безпеки

### 1. Bcrypt
- [ ] Відкрийте БД
- [ ] Перевірте поле `password`
- [ ] Має починатись з `$2b$10$` (bcrypt hash)
- [ ] Довжина ~60 символів

### 2. JWT
- [ ] Скопіюйте `auth_token` з cookies
- [ ] Вставте на https://jwt.io
- [ ] Перевірте payload: `userId`, `email`
- [ ] Перевірте `exp` (expiration)

### 3. HttpOnly
- [ ] Спробуйте прочитати cookie через JavaScript:
```javascript
document.cookie
```
- [ ] `auth_token` не повинен бути видимий (HttpOnly)

### 4. XSS захист
- [ ] Cookie HttpOnly ✓
- [ ] Токен не в localStorage ✓
- [ ] Токен не в sessionStorage ✓

## Тестування помилок

### 1. Невалідний JWT
- [ ] Змініть `auth_token` в cookies на невалідний
- [ ] Спробуйте `/api/auth/me`
- [ ] Має повернути 401

### 2. Прострочений JWT
- [ ] Змініть `JWT_EXPIRES_IN` на '1s' в `jwt.ts`
- [ ] Авторизуйтесь
- [ ] Зачекайте 2 секунди
- [ ] Спробуйте `/api/auth/me`
- [ ] Має повернути 401

### 3. Відсутній JWT_SECRET
- [ ] Видаліть `JWT_SECRET` з `.env`
- [ ] Перезапустіть сервер
- [ ] Спробуйте авторизуватись
- [ ] Використовується дефолтний ключ (warning в консолі)

## Тестування інтеграції

### 1. Форми
- [ ] LoginForm працює
- [ ] RegistrationForm працює
- [ ] Loading states показуються
- [ ] Помилки відображаються
- [ ] Модалки закриваються після успіху

### 2. UserMenu (якщо додано)
- [ ] Показується після авторизації
- [ ] Показує email користувача
- [ ] Кнопка "Вийти" працює
- [ ] Не показується для неавторизованих

### 3. Navbar
- [ ] Кнопки Login/Register для неавторизованих
- [ ] UserMenu для авторизованих
- [ ] Перемикається після login/logout

## Продуктивність

### 1. Швидкість
- [ ] Реєстрація < 1s
- [ ] Авторизація < 1s
- [ ] `/api/auth/me` < 100ms
- [ ] Вихід < 100ms

### 2. База даних
- [ ] Таблиця створюється автоматично
- [ ] Індекс на email (UNIQUE)
- [ ] З'єднання закриваються після запитів

## Консоль

### 1. Браузер
- [ ] Немає помилок в консолі
- [ ] Немає попереджень
- [ ] Network tab: всі запити успішні

### 2. Сервер
- [ ] Немає помилок в terminal
- [ ] Логи зрозумілі
- [ ] Немає deprecated warnings

## Production готовність

### 1. Безпека
- [ ] JWT_SECRET змінено на безпечний
- [ ] Паролі хешуються
- [ ] HttpOnly cookies
- [ ] Валідація даних

### 2. Код
- [ ] Повна типізація TypeScript
- [ ] Error handling
- [ ] Немає console.log (крім error)
- [ ] Немає TODO коментарів

### 3. Документація
- [ ] AUTH_SETUP.md прочитано
- [ ] AUTH_EXAMPLES.md прочитано
- [ ] Розумієте, як працює система

## 🎉 Якщо все ✅ - готово!

## Проблеми?

### Cookie не встановлюється
1. Перевірте `credentials: 'include'` в fetch
2. Перевірте Network tab → Response Headers
3. Перевірте, що API встановлює cookie

### JWT_SECRET не працює
1. Перевірте `.env` файл
2. Перезапустіть сервер (`Ctrl+C`, `npm run dev`)
3. Перевірте, що немає пробілів в ключі

### База даних не створюється
1. Перевірте права доступу
2. Перевірте, що `database.db` може бути створений
3. Перевірте консоль на помилки

### Форми не працюють
1. Перевірте консоль браузера
2. Перевірте Network tab
3. Перевірте, що API routes працюють

### 401 Unauthorized
1. Перевірте, що cookie встановлено
2. Перевірте, що JWT валідний
3. Перевірте JWT_SECRET

## Підтримка

Якщо щось не працює:
1. Перевірте консоль браузера (F12)
2. Перевірте консоль сервера (terminal)
3. Перевірте документацію (AUTH_*.md)
4. Перевірте .env файл
5. Перезапустіть сервер
