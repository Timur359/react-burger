import { configureStore } from '@reduxjs/toolkit';

import constructorReducer from './slices/constructor-slice/constructor-slice';
import ingredientsReducer from './slices/ingredients-slice/ingredients-slice';
import orderReducer from './slices/order-slice/order-slice';
import userReducer from './slices/user-slice/user-slice';

export const store = configureStore({
  reducer: {
    ingredients: ingredientsReducer,
    burgerConstructor: constructorReducer,
    order: orderReducer,
    user: userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
