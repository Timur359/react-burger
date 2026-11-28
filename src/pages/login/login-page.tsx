import { Button, EmailInput, PasswordInput } from '@krgaa/react-developer-burger-ui-components';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { AuthForm } from '@components/auth-form';
import { useAppDispatch } from '@services/hooks';
import { loginUser } from '@services/slices/user-slice/user-slice';

import type { FormEvent } from 'react';
import type { Location } from 'react-router-dom';

type TLoginState = {
  from?: Location;
};

export const LoginPage = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as TLoginState | null;
  const from = state?.from?.pathname ?? '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    const result = await dispatch(loginUser({ email, password }));
    if (loginUser.fulfilled.match(result)) {
      void navigate(from, { replace: true });
    }
  };

  return (
    <AuthForm
      title="Вход"
      onSubmit={(e) => {
        void handleSubmit(e);
      }}
      footer={
        <>
          <p>
            Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
          </p>
          <p>
            Забыли пароль? <Link to="/forgot-password">Восстановить пароль</Link>
          </p>
        </>
      }
    >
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
        Войти
      </Button>
    </AuthForm>
  );
};
