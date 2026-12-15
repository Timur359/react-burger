import { create } from 'axios';

import type {
  TAuthResponse,
  TRefreshResponse,
  TUserResponse,
  TIngredient,
  TOrderResponse,
} from '../types';
import type { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';

const BASE_URL = 'https://new-stellarburgers.education-services.ru/api';

export const api: AxiosInstance = create({
  baseURL: BASE_URL,
  timeout: 100000,
  headers: { 'Content-Type': 'application/json' },
});

const authApi: AxiosInstance = create({
  baseURL: BASE_URL,
  timeout: 100000,
  headers: { 'Content-Type': 'application/json' },
});

// Токены

const ACCESS_KEY = 'accessToken';
const REFRESH_KEY = 'refreshToken';

export const getAccessToken = (): string | null => localStorage.getItem(ACCESS_KEY);
export const getRefreshToken = (): string | null => localStorage.getItem(REFRESH_KEY);

export const saveTokens = (access: string, refresh: string): void => {
  localStorage.setItem(ACCESS_KEY, access);
  localStorage.setItem(REFRESH_KEY, refresh);
};

export const clearTokens = (): void => {
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
};

// Refresh token

export const refreshToken = async (): Promise<TRefreshResponse> => {
  const token = getRefreshToken();
  if (!token) {
    throw new Error('Нет refreshToken');
  }
  const response = await authApi.post<TRefreshResponse>('/auth/token', { token });
  saveTokens(response.data.accessToken, response.data.refreshToken);
  return response.data;
};

type TRetryConfig = InternalAxiosRequestConfig & { _retry?: boolean };

api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token && config.headers) {
    config.headers.authorization = token;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as TRetryConfig | undefined;
    if (!original || original._retry || error.response?.status !== 401) {
      return Promise.reject(error);
    }
    original._retry = true;
    try {
      const data = await refreshToken();
      if (original.headers) {
        original.headers.authorization = data.accessToken;
      }
      return await api.request(original);
    } catch (refreshError) {
      clearTokens();
      return Promise.reject(
        refreshError instanceof Error ? refreshError : new Error('Не удалось обновить токен')
      );
    }
  }
);

// Ингредиенты

export const getIngredients = async (): Promise<TIngredient[]> => {
  const response = await api.get<{ success: boolean; data: TIngredient[] }>('/ingredients');
  return response.data.data;
};

// Заказ

export const createOrder = async (ingredientIds: string[]): Promise<number> => {
  const response = await api.post<TOrderResponse>('/orders', { ingredients: ingredientIds });
  return response.data.order.number;
};

// Действия с auth

export const registerRequest = async (data: {
  email: string;
  password: string;
  name: string;
}): Promise<TAuthResponse> => {
  const response = await authApi.post<TAuthResponse>('/auth/register', data);
  return response.data;
};

export const loginRequest = async (data: {
  email: string;
  password: string;
}): Promise<TAuthResponse> => {
  const response = await authApi.post<TAuthResponse>('/auth/login', data);
  return response.data;
};

export const logoutRequest = async (): Promise<{ success: boolean; message: string }> => {
  const token = getRefreshToken();
  const response = await authApi.post<{ success: boolean; message: string }>('/auth/logout', {
    token,
  });
  return response.data;
};

export const getUserRequest = async (): Promise<TUserResponse> => {
  const response = await api.get<TUserResponse>('/auth/user');
  return response.data;
};

export const updateUserRequest = async (data: {
  name?: string;
  email?: string;
  password?: string;
}): Promise<TUserResponse> => {
  const response = await api.patch<TUserResponse>('/auth/user', data);
  return response.data;
};

export const forgotPasswordRequest = async (
  email: string
): Promise<{ success: boolean; message: string }> => {
  const response = await authApi.post<{ success: boolean; message: string }>('/password-reset', {
    email,
  });
  return response.data;
};

export const resetPasswordRequest = async (data: {
  password: string;
  token: string;
}): Promise<{ success: boolean; message: string }> => {
  const response = await authApi.post<{ success: boolean; message: string }>(
    '/password-reset/reset',
    data
  );
  return response.data;
};
