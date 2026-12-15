import {
  Button,
  EmailInput,
  Input,
  PasswordInput,
} from '@krgaa/react-developer-burger-ui-components';
import { useState } from 'react';
import { Link } from 'react-router-dom';

import { AuthForm } from '@components/auth-form';
import { useAppDispatch } from '@services/hooks';
import { registerUser } from '@services/slices/user-slice/user-slice';

import type { FormEvent } from 'react';

export const RegisterPage = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    void dispatch(registerUser({ name, email, password }));
  };

  return (
    <AuthForm
      title="Регистрация"
      onSubmit={handleSubmit}
      footer={
        <>
          Уже зарегистрированы? <Link to="/login">Войти</Link>
        </>
      }
    >
      <Input
        type="text"
        placeholder="Имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
        name="name"
        size="default"
      />
      <EmailInput
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        name="email"
        isIcon={false}
      />
      <PasswordInput
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        name="password"
      />
      <Button htmlType="submit" type="primary" size="medium">
        Зарегистрироваться
      </Button>
    </AuthForm>
  );
};
