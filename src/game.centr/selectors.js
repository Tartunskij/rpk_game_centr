// Games
export const selectAllGames = (state) => state.games.items;
export const selectGameById = (state, id) => 
  state.games.items.find((g) => g.id === Number(id));

// Filters
export const selectFilters = (state) => state.filters;

// Wishlists
export const selectWishlists = (state) => state.wishlists.items;
export const selectWishlistById = (state, id) =>
  state.wishlists.items.find((l) => l.id === Number(id));

// Wishlist Items
export const selectWishlistItems = (state) => state.wishlistItems.items;
export const selectGamesInWishlist = (state, wishlistId) =>
  state.wishlistItems.items
    .filter((item) => item.wishlistId === Number(wishlistId))
    .map((item) => item.gameId);

// Auth
export const selectAuthUser = (state) => state.auth.user;
export const selectAuthError = (state) => state.auth.error;
export const selectIsAuthenticated = (state) => Boolean(state.auth.user);

// Cart
export const selectCartItems = (state) => state.cart.items;
export const selectCartTotal = (state) => state.cart.total;
export const selectCartCount = (state) => state.cart.count;