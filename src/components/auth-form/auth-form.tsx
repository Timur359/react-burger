import type { FormEvent, ReactNode } from 'react';

import styles from './auth-form.module.css';

type TAuthFormProps = {
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  onSubmit?: (e: FormEvent<HTMLFormElement>) => void;
};

export const AuthForm = ({
  title,
  children,
  footer,
  onSubmit,
}: TAuthFormProps): React.JSX.Element => {
  return (
    <section className={styles.wrapper}>
      <h1 className={`text text_type_main-medium mb-6 ${styles.title}`}>{title}</h1>
      <form className={styles.form} onSubmit={onSubmit ?? ((e): void => e.preventDefault())}>
        {children}
      </form>
      {footer && (
        <div className={`text text_type_main-default mt-20 ${styles.footer}`}>{footer}</div>
      )}
    </section>
  );
};
