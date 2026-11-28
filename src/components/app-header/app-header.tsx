import {
  BurgerIcon,
  ListIcon,
  Logo,
  ProfileIcon,
} from '@krgaa/react-developer-burger-ui-components';
import { NavLink, useLocation } from 'react-router-dom';

import styles from './app-header.module.css';

const iconType = (isActive: boolean): 'primary' | 'secondary' =>
  isActive ? 'primary' : 'secondary';

export const AppHeader = (): React.JSX.Element => {
  const { pathname } = useLocation();
  const isConstructorActive = pathname === '/' || pathname.startsWith('/ingredients');

  return (
    <header className={styles.header}>
      <nav className={`${styles.menu} p-4`}>
        <div className={styles.menuPartLeft}>
          <NavLink
            to="/"
            end
            className={isConstructorActive ? `${styles.link} ${styles.linkActive}` : styles.link}
          >
            <BurgerIcon type={iconType(isConstructorActive)} />
            <p className="text text_type_main-default ml-2">Конструктор</p>
          </NavLink>

          <NavLink
            to="/feed"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.linkActive} ml-10` : `${styles.link} ml-10`
            }
          >
            {({ isActive }) => (
              <>
                <ListIcon type={iconType(isActive)} />
                <p className="text text_type_main-default ml-2">Лента заказов</p>
              </>
            )}
          </NavLink>
        </div>

        <div className={styles.logo}>
          <NavLink to="/">
            <Logo />
          </NavLink>
        </div>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            isActive
              ? `${styles.link} ${styles.linkActive} ${styles.linkPositionLast}`
              : `${styles.link} ${styles.linkPositionLast}`
          }
        >
          {({ isActive }) => (
            <>
              <ProfileIcon type={iconType(isActive)} />
              <p className="text text_type_main-default ml-2">Личный кабинет</p>
            </>
          )}
        </NavLink>
      </nav>
    </header>
  );
};
