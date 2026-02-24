"use client";

import React from "react";
import { Form } from "@heroui/form";
import { Input } from "@heroui/input";
import { Button } from "@heroui/react";

type FormDataType = {
  email: string;
  password: string;
  confirmPassword: string;
};

interface RegistrationFormProps {
  onSuccess?: () => void;
}

const RegistrationForm = ({ onSuccess }: RegistrationFormProps) => {
  const [error, setError] = React.useState<string | null>(null);
  const [passwordError, setPasswordError] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData) as FormDataType;

    if (data.password !== data.confirmPassword) {
      setPasswordError("Паролі не співпадають");
      return;
    }

    setPasswordError(null);
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          email: data.email,
          password: data.password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.error || 'Помилка реєстрації');
        return;
      }

      if (result.success) {
        // Success - close modal
        if (onSuccess) {
          onSuccess();
        }
        // Optionally auto-login or show success message
        alert('Реєстрація успішна! Тепер увійдіть.');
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
        Реєстрація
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
        minLength={6}
        errorMessage="Мінімум 6 символів"
      />

      <Input
        isRequired
        label="Підтвердження пароля"
        name="confirmPassword"
        type="password"
        placeholder="••••••••"
        isInvalid={Boolean(passwordError)}
        errorMessage={passwordError ?? undefined}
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
        {isLoading ? 'Реєстрація...' : 'Зареєструватися'}
      </Button>
    </Form>
  );
};

export default RegistrationForm;
