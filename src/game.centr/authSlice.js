import { createSlice } from '@reduxjs/toolkit';

const USERS_KEY = 'game-store-users';
const SESSION_KEY = 'game-store-session';

async function hashPassword(password) {
  const data = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function loadUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveSession(user) {
  if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  else localStorage.removeItem(SESSION_KEY);
}

const initialState = {
  user: loadSession(),
  users: loadUsers(),
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setError: (state, action) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.user = action.payload;
      state.error = null;
      saveSession(action.payload);
    },
    logout: (state) => {
      state.user = null;
      state.error = null;
      saveSession(null);
    },
    registerSuccess: (state, action) => {
      state.users.push(action.payload);
      state.user = action.payload;
      state.error = null;
      saveUsers(state.users);
      saveSession(action.payload);
    },
  },
});

export const { setError, clearError, loginSuccess, logout, registerSuccess } =
  authSlice.actions;

export const registerUser = (payload) => async (dispatch, getState) => {
  const { name, email, password } = payload;
  const { users } = getState().auth;

  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    dispatch(setError('Пользователь с таким email уже существует'));
    return false;
  }

  const passwordHash = await hashPassword(password);
  const maxId = users.reduce((max, u) => (u.id > max ? u.id : max), 0);
  const user = { id: maxId + 1, name: name.trim(), email: email.trim().toLowerCase() };

  dispatch(registerSuccess({ ...user, passwordHash }));
  return true;
};

export const loginUser = (payload) => async (dispatch, getState) => {
  const { email, password } = payload;
  const { users } = getState().auth;
  const passwordHash = await hashPassword(password);
  const found = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.passwordHash === passwordHash
  );

  if (!found) {
    dispatch(setError('Неверный email или пароль'));
    return false;
  }

  const { passwordHash: _omit, ...safeUser } = found;
  dispatch(loginSuccess(safeUser));
  return true;
};

export default authSlice.reducer;