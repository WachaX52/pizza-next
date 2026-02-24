"use client";

import React from "react";
import { Form } from "@heroui/form";
import { Input } from "@heroui/input";
import { Button } from "@heroui/react";

type LoginFormData = {
  email: string;
  password: string;
};

interface LoginFormProps {
  onSuccess?: () => void;
}

const LoginForm = ({ onSuccess }: LoginFormProps) => {
  const [error, setError] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData) as LoginFormData;

    if (!data.email || !data.password) {
      setError("Заповніть всі поля");
      return;
    }

    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.error || 'Помилка входу');
        return;
      }

      if (result.success) {
        // Success - close modal and refresh
        if (onSuccess) {
          onSuccess();
        }
        window.location.reload();
      }
    } catch (err) {
      setError('Помилка з\'єднання з сервером');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Form
      onSubmit={onSubmit}
      className="w-full max-w-sm space-y-4 p-6 rounded-xl border"
    >
      <h2 className="text-xl font-semibold text-center text-black">
        Вхід
      </h2>

      <Input
        isRequired
        label="Email"
        name="email"
        type="email"
        placeholder="you@example.com"
        errorMessage="Введіть коректну пошту"
      />

      <Input
        isRequired
        label="Пароль"
        name="password"
        type="password"
        placeholder="••••••••"
      />

      {error && (
        <p className="text-sm text-red-500">
          {error}
        </p>
      )}

      <Button
        type="submit"
        color="primary"
        className="w-full"
        isLoading={isLoading}
        disabled={isLoading}
      >
        {isLoading ? 'Вхід...' : 'Увійти'}
      </Button>
    </Form>
  );
};

export default LoginForm;
