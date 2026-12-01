import { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';

import { AppHeader } from '@components/app-header/app-header';
import { IngredientDetails } from '@components/ingredient-details/ingredient-details';
import { Modal } from '@components/modal/modal';
import { OrderDetails } from '@components/order-details/order-details';
import { ProtectedRoute } from '@components/protected-route';
import {
  FeedPage,
  ForgotPasswordPage,
  Home,
  IngredientDetailsPage,
  LoginPage,
  NotFoundPage,
  ProfileInfo,
  ProfileOrdersPage,
  ProfilePage,
  RegisterPage,
  ResetPasswordPage,
} from '@pages/index';
import { useAppDispatch, useAppSelector } from '@services/hooks';
import { fetchIngredients } from '@services/slices/ingredients-slice/ingredients-slice';
import { clearOrderNumber } from '@services/slices/order-slice/order-slice';
import { fetchUser, setAuthChecked } from '@services/slices/user-slice/user-slice';
import { getAccessToken } from '@utils/api';

import styles from './app.module.css';

type TLocationState = {
  background?: Location;
};

export const App = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as TLocationState | null;
  const background = state?.background;

  const { items, isLoading, error } = useAppSelector((s) => s.ingredients);
  const { orderNumber } = useAppSelector((s) => s.order);

  useEffect(() => {
    void dispatch(fetchIngredients());
  }, [dispatch]);

  useEffect(() => {
    if (getAccessToken()) {
      void dispatch(fetchUser());
    } else {
      dispatch(setAuthChecked());
    }
  }, [dispatch]);

  const closeIngredientModal = (): void => {
    void navigate(-1);
  };

  const closeOrderModal = (): void => {
    dispatch(clearOrderNumber());
  };

  const ingredientId = location.pathname.startsWith('/ingredients/')
    ? location.pathname.split('/')[2]
    : null;
  const modalIngredient = ingredientId
    ? items.find((item) => item._id === ingredientId)
    : undefined;

  if (isLoading && items.length === 0) {
    return <div>Загрузка...</div>;
  }
  if (error) return <div>Ошибка: {error}</div>;

  return (
    <div className={styles.app}>
      <AppHeader />

      <Routes location={background ?? location}>
        <Route path="/" element={<Home />} />
        <Route path="/ingredients/:id" element={<IngredientDetailsPage />} />

        <Route
          path="/register"
          element={
            <ProtectedRoute onlyUnAuth>
              <RegisterPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/login"
          element={
            <ProtectedRoute onlyUnAuth>
              <LoginPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/forgot-password"
          element={
            <ProtectedRoute onlyUnAuth>
              <ForgotPasswordPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reset-password"
          element={
            <ProtectedRoute onlyUnAuth>
              <ResetPasswordPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        >
          <Route index element={<ProfileInfo />} />
          <Route path="orders" element={<ProfileOrdersPage />} />
        </Route>

        <Route path="/feed" element={<FeedPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      {background && modalIngredient && (
        <Modal title="Детали ингредиента" onClose={closeIngredientModal}>
          <IngredientDetails ingredient={modalIngredient} />
        </Modal>
      )}

      {orderNumber && (
        <Modal onClose={closeOrderModal}>
          <OrderDetails orderNumber={String(orderNumber)} />
        </Modal>
      )}
    </div>
  );
};
