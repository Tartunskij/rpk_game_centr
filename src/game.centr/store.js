import { configureStore } from '@reduxjs/toolkit';
import gamesReducer from '../features/games/gamesSlice';
import filtersReducer from '../features/filters/filtersSlice';
import wishlistsReducer from '../features/wishlist/wishlistsSlice';
import wishlistItemsReducer from '../features/wishlist/wishlistItemsSlice';
import authReducer from '../features/auth/authSlice';
import cartReducer from '../features/cart/cartSlice';
import gamesReducer from './gamesActions';
import cartReducer from '../features/cart/cartSlice';

export const store = configureStore({
  reducer: {
    games: gamesReducer,      
    filters: filtersReducer,
    wishlists: wishlistsReducer,
    wishlistItems: wishlistItemsReducer,
    auth: authReducer,
    cart: cartReducer,        
  },
});

export default store;