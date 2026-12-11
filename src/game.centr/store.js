import { configureStore } from '@reduxjs/toolkit';
import filtersReducer from './filtersSlice';
import wishlistsReducer from './wishlistsSlice';
import wishlistItemsReducer from './wishlistItemsSlice';
import authReducer from './authSlice';

export const store = configureStore({
  reducer: {
    filters: filtersReducer,
    wishlists: wishlistsReducer,
    wishlistItems: wishlistItemsReducer,
    auth: authReducer,
  },
});

export default store;