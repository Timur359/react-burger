import styles from './profile-orders-page.module.css';

export const ProfileOrdersPage = (): React.JSX.Element => {
  return (
    <div className={styles.wrapper}>
      <p className="text text_type_main-medium">История заказов</p>
      <p className="text text_type_main-default text_color_inactive mt-4">
        Раздел находится в разработке
      </p>
    </div>
  );
};
