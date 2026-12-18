import { Routes, Route, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useTheme } from './hooks/useTheme';
import { selectIsAuthenticated, selectAuthUser, selectCartCount } from './game.centr/selectors';
import GameList from './components/games/GameList';
import GameForm from './components/games/GameForm';
import GameDetails from './components/games/GameDetails';
import WishlistList from './components/WishlistList';
import WishlistForm from './components/WishlistForm';
import WishlistDetails from './components/WishlistDetails';
import Login from './components/Login';
import Register from './components/Register';
import RequireAuth from './components/auth/RequireAuth';
import Cart from './components/cart/Cart';

function App() {
  const { theme, cycleTheme } = useTheme();
  const isAuth = useSelector(selectIsAuthenticated);
  const user = useSelector(selectAuthUser);
  const cartCount = useSelector(selectCartCount);

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__titles">
          <h1 className="app-title">Game Store</h1>
          <p className="app-subtitle">Каталог игр</p>
        </div>
        <div className="app-header__actions">
          {isAuth && <span className="app-header__user">{user?.name}</span>}
          <button 
            type="button" 
            className="theme-toggle" 
            onClick={cycleTheme}
            title={`Текущая тема: ${theme}`}
          >
            🎨 Тема
          </button>
        </div>
      </header>

      <nav className="nav">
        <NavLink to="/">Каталог</NavLink>
        <NavLink to="/wishlists">Списки желаемого</NavLink>
        <NavLink to="/cart">
          Корзина {cartCount > 0 && `(${cartCount})`}
        </NavLink>
        {isAuth ? (
          <>
            <NavLink to="/add-game">Добавить игру</NavLink>
          </>
        ) : (
          <>
            <NavLink to="/login">Вход</NavLink>
            <NavLink to="/register">Регистрация</NavLink>
          </>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<GameList />} />
        <Route path="/games/:id" element={<GameDetails />} />
        <Route path="/add-game" element={<RequireAuth><GameForm /></RequireAuth>} />
        <Route path="/edit/:id" element={<RequireAuth><GameForm /></RequireAuth>} />
        <Route path="/wishlists" element={<WishlistList />} />
        <Route path="/add-wishlist" element={<RequireAuth><WishlistForm /></RequireAuth>} />
        <Route path="/wishlists/:id" element={<WishlistDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}

export default App;