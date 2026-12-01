import { Button } from '@krgaa/react-developer-burger-ui-components';
import { Link } from 'react-router-dom';

import styles from './not-found-page.module.css';

export const NotFoundPage = (): React.JSX.Element => {
  return (
    <div className={styles.wrapper}>
      <p className={`text text_type_digits-large ${styles.code}`}>404</p>
      <p className="text text_type_main-medium mt-6">Страница не найдена</p>
      <p className="text text_type_main-default text_color_inactive mt-4">
        Возможно, она была удалена или вы ошиблись адресом
      </p>
      <Link to="/" className={`mt-10 ${styles.link}`}>
        <Button htmlType="button" type="primary" size="medium">
          На главную
        </Button>
      </Link>
    </div>
  );
};
