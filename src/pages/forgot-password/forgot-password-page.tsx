import { Button, EmailInput } from '@krgaa/react-developer-burger-ui-components';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { AuthForm } from '@components/auth-form';
import { forgotPasswordRequest } from '@utils/api';
import { setResetPasswordAllowed } from '@utils/auth';

import type { FormEvent } from 'react';

export const ForgotPasswordPage = (): React.JSX.Element => {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    try {
      await forgotPasswordRequest(email);
      setResetPasswordAllowed(true);
      void navigate('/reset-password');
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
      <EmailInput
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        name="email"
        placeholder="Укажите e-mail"
        isIcon={false}
      />
      <Button htmlType="submit" type="primary" size="medium">
        Восстановить
      </Button>
    </AuthForm>
  );
};
