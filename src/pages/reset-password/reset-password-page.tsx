import { Button, Input, PasswordInput } from '@krgaa/react-developer-burger-ui-components';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { AuthForm } from '@components/auth-form';
import { resetPasswordRequest } from '@utils/api';
import { isResetPasswordAllowed, setResetPasswordAllowed } from '@utils/auth';

import type { FormEvent } from 'react';

export const ResetPasswordPage = (): React.JSX.Element => {
  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!isResetPasswordAllowed()) {
      void navigate('/forgot-password', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    try {
      await resetPasswordRequest({ password, token });
      setResetPasswordAllowed(false);
      void navigate('/login');
    } catch {
      console.error();
    }
  };

  return (
    <AuthForm
      title="Восстановление пароля"
      onSubmit={(e) => {
        void handleSubmit(e);
      }}
      footer={
        <p>
          Вспомнили пароль? <Link to="/login">Войти</Link>
        </p>
      }
    >
      <PasswordInput
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        name="password"
        placeholder="Введите новый пароль"
      />
      <Input
        type="text"
        placeholder="Введите код из письма"
        value={token}
        onChange={(e) => setToken(e.target.value)}
        name="token"
        size="default"
      />
      <Button htmlType="submit" type="primary" size="medium">
        Сохранить
      </Button>
    </AuthForm>
  );
};
