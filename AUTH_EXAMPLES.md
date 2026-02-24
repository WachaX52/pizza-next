# 🔐 Приклади використання аутентифікації

## 📋 Зміст

1. [Базове використання](#базове-використання)
2. [Захищені роути](#захищені-роути)
3. [Клієнтські компоненти](#клієнтські-компоненти)
4. [Інтеграція з існуючим кодом](#інтеграція-з-існуючим-кодом)

## Базове використання

### 1. Реєстрація користувача

```typescript
// Client-side
const handleRegister = async (email: string, password: string) => {
  try {
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email, password }),
    });

    const result = await response.json();

    if (result.success) {
      alert('Реєстрація успішна!');
    } else {
      alert(result.error);
    }
  } catch (error) {
    console.error('Registration error:', error);
  }
};
```

### 2. Авторизація

```typescript
// Client-side
const handleLogin = async (email: string, password: string) => {
  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email, password }),
    });

    const result = await response.json();

    if (result.success) {
      // Cookie встановлено автоматично
      window.location.reload(); // Оновити UI
    } else {
      alert(result.error);
    }
  } catch (error) {
    console.error('Login error:', error);
  }
};
```

### 3. Вихід

```typescript
// Client-side
const handleLogout = async () => {
  try {
    const response = await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'include',
    });

    if (response.ok) {
      window.location.reload();
    }
  } catch (error) {
    console.error('Logout error:', error);
  }
};
```

### 4. Отримання поточного користувача

```typescript
// Client-side
const getCurrentUser = async () => {
  try {
    const response = await fetch('/api/auth/me', {
      credentials: 'include',
    });

    if (response.ok) {
      const { user } = await response.json();
      return user;
    }
    return null;
  } catch (error) {
    console.error('Get user error:', error);
    return null;
  }
};
```

## Захищені роути

### Приклад 1: Простий захищений роут

```typescript
// src/app/api/orders/route.ts
import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth/middleware';

export async function GET() {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }

  // Користувач авторизований - повертаємо дані
  const orders = getOrdersByUserId(user.id);
  return NextResponse.json({ orders });
}
```

### Приклад 2: З requireAuth

```typescript
// src/app/api/profile/route.ts
import { NextResponse } from 'next/server';
import { getCurrentUser, requireAuth } from '@/lib/auth/middleware';

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    requireAuth(user); // Викине помилку, якщо не авторизований

    const body = await request.json();
    
    // Оновити профіль користувача
    updateUserProfile(user.id, body);

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }
    throw error;
  }
}
```

### Приклад 3: Захист корзини

```typescript
// src/app/api/cart/checkout/route.ts
import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth/middleware';

export async function POST(request: Request) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json(
      { error: 'Please login to checkout' },
      { status: 401 }
    );
  }

  const { items } = await request.json();

  // Створити замовлення для користувача
  const order = createOrder(user.id, items);

  return NextResponse.json({ order });
}
```

## Клієнтські компоненти

### 1. Компонент профілю

```typescript
'use client';

import { useEffect, useState } from 'react';
import { User } from '@/types/auth.types';

export function UserProfile() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const response = await fetch('/api/auth/me', {
        credentials: 'include',
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
      }
    } catch (error) {
      console.error('Failed to fetch user:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>Please login</div>;

  return (
    <div>
      <h2>Profile</h2>
      <p>Email: {user.email}</p>
      <p>Member since: {new Date(user.created_at).toLocaleDateString()}</p>
    </div>
  );
}
```

### 2. Захищена сторінка

```typescript
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ProtectedPage() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/me', {
        credentials: 'include',
      });

      if (!response.ok) {
        router.push('/'); // Redirect to home if not authenticated
      }
    } catch (error) {
      router.push('/');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1>Protected Content</h1>
      <p>Only authenticated users can see this.</p>
    </div>
  );
}
```

### 3. Conditional rendering

```typescript
'use client';

import { useEffect, useState } from 'react';
import { User } from '@/types/auth.types';

export function ConditionalContent() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    fetch('/api/auth/me', { credentials: 'include' })
      .then(res => res.ok ? res.json() : null)
      .then(data => setUser(data?.user || null));
  }, []);

  return (
    <div>
      {user ? (
        <div>
          <p>Welcome, {user.email}!</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <div>
          <button onClick={openLoginModal}>Login</button>
          <button onClick={openRegisterModal}>Register</button>
        </div>
      )}
    </div>
  );
}
```

## Інтеграція з існуючим кодом

### 1. Додати авторизацію до AI чату

```typescript
// src/app/api/ai/route.ts
import { getCurrentUser } from '@/lib/auth/middleware';

export async function POST(request: Request) {
  const user = await getCurrentUser();

  // Опціонально: вимагати авторизацію
  if (!user) {
    return NextResponse.json(
      { error: 'Please login to use AI assistant' },
      { status: 401 }
    );
  }

  // Продовжити з AI логікою
  const { message } = await request.json();
  // ... OpenAI API call
}
```

### 2. Зберігати замовлення користувача

```typescript
// src/app/api/orders/create/route.ts
import { getCurrentUser } from '@/lib/auth/middleware';
import Database from 'better-sqlite3';

export async function POST(request: Request) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json(
      { error: 'Please login to create order' },
      { status: 401 }
    );
  }

  const { items, total } = await request.json();

  const db = new Database('database.db');
  
  // Створити таблицю замовлень, якщо не існує
  db.exec(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      items TEXT NOT NULL,
      total REAL NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);

  // Створити замовлення
  const stmt = db.prepare(
    'INSERT INTO orders (user_id, items, total) VALUES (?, ?, ?)'
  );
  
  const result = stmt.run(user.id, JSON.stringify(items), total);
  
  db.close();

  return NextResponse.json({
    success: true,
    orderId: result.lastInsertRowid,
  });
}
```

### 3. Історія замовлень

```typescript
// src/app/api/orders/history/route.ts
import { getCurrentUser } from '@/lib/auth/middleware';
import Database from 'better-sqlite3';

export async function GET() {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }

  const db = new Database('database.db');
  
  const orders = db
    .prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC')
    .all(user.id);
  
  db.close();

  return NextResponse.json({ orders });
}
```

### 4. Оновити Navbar з UserMenu

```typescript
// src/components/UI/layout/Navbar.tsx
import { UserMenu } from '@/components/auth/user-menu';

export default function Header() {
  return (
    <Navbar>
      {/* ... existing code ... */}
      
      <NavbarContent justify="end">
        <NavbarItem>
          <CartIcon />
        </NavbarItem>

        {/* Додати UserMenu */}
        <NavbarItem>
          <UserMenu />
        </NavbarItem>

        {/* Або показувати кнопки login/register, якщо не авторизований */}
        <NavbarItem className="hidden lg:flex">
          <Button onPress={() => setIsLoginOpen(true)}>
            Вхід
          </Button>
        </NavbarItem>
      </NavbarContent>
    </Navbar>
  );
}
```

## 🔒 Best Practices

### 1. Завжди використовуйте credentials: 'include'

```typescript
// ✅ Правильно
fetch('/api/auth/login', {
  credentials: 'include',
  // ...
});

// ❌ Неправильно
fetch('/api/auth/login', {
  // credentials відсутні
});
```

### 2. Обробляйте помилки

```typescript
try {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    credentials: 'include',
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error);
  }

  const result = await response.json();
  // Success
} catch (error) {
  console.error('Login failed:', error);
  alert(error.message);
}
```

### 3. Перевіряйте авторизацію на сервері

```typescript
// ❌ Не покладайтеся тільки на клієнтську перевірку
if (user) {
  // Show protected content
}

// ✅ Завжди перевіряйте на сервері
export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  // Return protected data
}
```

### 4. Не зберігайте токени в localStorage

```typescript
// ❌ Небезпечно (вразливо до XSS)
localStorage.setItem('token', token);

// ✅ Використовуйте HttpOnly cookies (автоматично)
// Токен встановлюється сервером в cookie
```

## 🎯 Готово!

Тепер ви знаєте, як використовувати систему аутентифікації в різних сценаріях!
