import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [
    { id: 1, title: "Cyberpunk 2077", platform: "PC", price: 29.99, status: "Доступна", controller: true },
    { id: 2, title: "God of War Ragnarök", platform: "PS5", price: 49.99, status: "Доступна", controller: true },
    { id: 3, title: "Elden Ring", platform: "PC", price: 59.99, status: "Скоро", controller: true },
    { id: 4, title: "The Last of Us Part II", platform: "PS5", price: 39.99, status: "Доступна", controller: true },
    { id: 5, title: "Forza Horizon 5", platform: "Xbox", price: 29.99, status: "Скоро", controller: true },
    { id: 6, title: "Baldur's Gate 3", platform: "PC", price: 29.99, status: "Доступна", controller: false },
    { id: 7, title: "Zelda: Tears of the Kingdom", platform: "Switch", price: 69.99, status: "Доступна", controller: true },
  ],
};

const gamesSlice = createSlice({
  name: 'games',
  initialState,
  reducers: {
    addGame: (state, action) => {
      const maxId = state.items.reduce((max, g) => (g.id > max ? g.id : max), 0);
      state.items.push({ ...action.payload, id: maxId + 1 });
    },
    removeGame: (state, action) => {
      state.items = state.items.filter((g) => g.id !== action.payload);
    },
    updateGame: (state, action) => {
      const index = state.items.findIndex((g) => g.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...action.payload };
      }
    },
    toggleGameController: (state, action) => {
      const game = state.items.find((g) => g.id === action.payload);
      if (game) game.controller = !game.controller;
    },
    setGameStatus: (state, action) => {
      const { id, status } = action.payload;
      const game = state.items.find((g) => g.id === id);
      if (game) game.status = status;
    },
    resetGames: (state) => {
      state.items = initialState.items.map(g => ({...g}));
    },
  },
});

export const {
  addGame,
  removeGame,
  updateGame,
  toggleGameController,
  setGameStatus,
  resetGames,
} = gamesSlice.actions;

export default gamesSlice.reducer;