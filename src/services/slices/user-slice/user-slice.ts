import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import {
  clearTokens,
  getUserRequest,
  loginRequest,
  logoutRequest,
  registerRequest,
  saveTokens,
  updateUserRequest,
} from '@utils/api';

import type { TUser } from '@/utils';

type TUserState = {
  user: TUser | null;
  isAuthChecked: boolean;
  isLoading: boolean;
  error: string | null;
};

const initialState: TUserState = {
  user: null,
  isAuthChecked: false,
  isLoading: false,
  error: null,
};

export const fetchUser = createAsyncThunk('user/fetchUser', async (_, { rejectWithValue }) => {
  try {
    const data = await getUserRequest();
    return data.user;
  } catch {
    return rejectWithValue('Не удалось получить пользователя');
  }
});

export const registerUser = createAsyncThunk(
  'user/register',
  async (payload: { email: string; password: string; name: string }, { rejectWithValue }) => {
    try {
      const data = await registerRequest(payload);
      saveTokens(data.accessToken, data.refreshToken);
      return data.user;
    } catch {
      return rejectWithValue('Ошибка регистрации');
    }
  }
);

export const loginUser = createAsyncThunk(
  'user/login',
  async (payload: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const data = await loginRequest(payload);
      saveTokens(data.accessToken, data.refreshToken);
      return data.user;
    } catch {
      return rejectWithValue('Неверный логин или пароль');
    }
  }
);

export const logoutUser = createAsyncThunk('user/logout', async (_, { rejectWithValue }) => {
  try {
    await logoutRequest();
    clearTokens();
    return true;
  } catch {
    clearTokens();
    return rejectWithValue('Ошибка выхода');
  }
});

export const updateUser = createAsyncThunk(
  'user/update',
  async (payload: { name?: string; email?: string; password?: string }, { rejectWithValue }) => {
    try {
      const data = await updateUserRequest(payload);
      return data.user;
    } catch {
      return rejectWithValue('Ошибка обновления данных');
    }
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    clearUserError: (state) => {
      state.error = null;
    },
    setAuthChecked: (state) => {
      state.isAuthChecked = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthChecked = true;
        state.user = action.payload;
      })
      .addCase(fetchUser.rejected, (state) => {
        state.isLoading = false;
        state.isAuthChecked = true;
        state.user = null;
      })
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) ?? 'Ошибка';
      })
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) ?? 'Ошибка';
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
      })
      .addCase(updateUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) ?? 'Ошибка';
      });
  },
});

export const { clearUserError, setAuthChecked } = userSlice.actions;
export default userSlice.reducer;
