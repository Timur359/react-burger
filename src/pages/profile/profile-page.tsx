import { NavLink, Outlet } from 'react-router-dom';

import { useAppDispatch } from '@services/hooks';
import { logoutUser } from '@services/slices/user-slice/user-slice';

import styles from './profile-page.module.css';

const getLinkClass = ({ isActive }: { isActive: boolean }): string =>
  isActive ? `${styles.link} ${styles.link_active}` : styles.link;

export const ProfilePage = (): React.JSX.Element => {
  const dispatch = useAppDispatch();

  const handleLogout = (): void => {
    void dispatch(logoutUser());
  };

  return (
    <section className={styles.wrapper}>
      <nav className={`${styles.menu} mr-15`}>
        <NavLink to="/profile" end className={getLinkClass}>
          <span className="text text_type_main-medium">Профиль</span>
        </NavLink>
        <NavLink to="/profile/orders" className={getLinkClass}>
          <span className="text text_type_main-medium">История заказов</span>
        </NavLink>
        <button type="button" className={`${styles.link} ${styles.logout}`} onClick={handleLogout}>
          <span className="text text_type_main-medium">Выход</span>
        </button>
        <p className={`text text_type_main-default text_color_inactive mt-20 ${styles.hint}`}>
          В этом разделе вы можете изменить свои персональные данные
        </p>
      </nav>

      <div className={styles.content}>
        <Outlet />
      </div>
    </section>
  );
};
