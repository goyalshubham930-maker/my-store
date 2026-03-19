import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api, { setAuthToken } from '@/services/api';
import { AuthUser } from '@/types';

interface AuthState {
  user: AuthUser | null;
  loading: boolean;
  bootstrapped: boolean;
  error?: string;
}

const initialState: AuthState = { loading: false, bootstrapped: false, user: null };

export const login = createAsyncThunk('auth/login', async (payload: { email: string; password: string }) => {
  const { data } = await api.post<AuthUser>('/auth/login', payload);
  await AsyncStorage.setItem('quickkart_auth', JSON.stringify(data));
  setAuthToken(data.token);
  return data;
});

export const restoreSession = createAsyncThunk('auth/restore', async () => {
  const raw = await AsyncStorage.getItem('quickkart_auth');
  if (!raw) return null;
  const user = JSON.parse(raw) as AuthUser;
  setAuthToken(user.token);
  return user;
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      AsyncStorage.removeItem('quickkart_auth');
      setAuthToken(undefined);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => { state.loading = true; state.error = undefined; })
      .addCase(login.fulfilled, (state, action) => { state.loading = false; state.user = action.payload; })
      .addCase(login.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })
      .addCase(restoreSession.fulfilled, (state, action) => { state.user = action.payload; state.bootstrapped = true; });
  }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
