import { Button, Input, PasswordInput } from '@krgaa/react-developer-burger-ui-components';
import { useEffect, useMemo, useState } from 'react';

import { useAppDispatch, useAppSelector } from '@services/hooks';
import { updateUser } from '@services/slices/user-slice/user-slice';

import type { FormEvent } from 'react';

import styles from './profile-info.module.css';

export const ProfileInfo = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.user.user);
  const isLoading = useAppSelector((s) => s.user.isLoading);

  const initialName = user?.name ?? '';
  const initialEmail = user?.email ?? '';

  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');

  // Синхронизация при загрузке/смене пользователя
  useEffect(() => {
    setName(initialName);
    setEmail(initialEmail);
    setPassword('');
  }, [initialName, initialEmail]);

  const isDirty = useMemo(
    () => name !== initialName || email !== initialEmail || password !== '',
    [name, email, password, initialName, initialEmail]
  );

  const handleCancel = (): void => {
    setName(initialName);
    setEmail(initialEmail);
    setPassword('');
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    void dispatch(
      updateUser({
        name,
        email,
        password: password !== '' ? password : '',
      })
    );
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <Input
        type="text"
        placeholder="Имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
        name="name"
        size="default"
        icon="EditIcon"
      />
      <Input
        type="text"
        placeholder="Логин"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        name="email"
        size="default"
        icon="EditIcon"
      />
      <PasswordInput
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        name="password"
        icon="EditIcon"
      />

      {isDirty && (
        <div className={styles.actions}>
          <Button htmlType="button" type="secondary" size="medium" onClick={handleCancel}>
            Отмена
          </Button>
          <Button htmlType="submit" type="primary" size="medium" disabled={isLoading}>
            {isLoading ? 'Сохранение...' : 'Сохранить'}
          </Button>
        </div>
      )}
    </form>
  );
};
