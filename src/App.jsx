import { Routes, Route, NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import GameList from './views/GameList';
import GameForm from './views/GameForm';
import WishlistList from './views/WishlistList';
import WishlistForm from './views/WishlistForm';
import WishlistDetails from './views/WishlistDetails';
import GameDetails from './views/GameDetails';
import Login from './views/Login';
import Register from './views/Register';
import RequireAuth from './components/RequireAuth';
import { useTheme } from './useTheme';
import { logout } from './game.centr/authSlice';
import { selectAuthUser } from './game.centr/selectors';
import './App.css';

const THEME_LABEL = { light: 'Светлая', dark: 'Тёмная', witcher: 'Ведьмачья' };

function App() {
  const { theme, cycleTheme } = useTheme();
  const user = useSelector(selectAuthUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <div className="app">
            <header className="app-header">
        <div className="app-header__titles">
          <h1 className="app-title">Game Store</h1>
          <p className="app-subtitle">Каталог игр и управление товарами</p>
        </div>

        <div className="app-header__actions">
          {user ? (
            <>
              <span className="app-header__user">{user.name}</span>
              <button type="button" className="theme-toggle" onClick={handleLogout}>Выйти</button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="theme-toggle">Войти</NavLink>
              <NavLink to="/register" className="theme-toggle">Регистрация</NavLink>
            </>
          )}
          <button type="button" className="theme-toggle" onClick={cycleTheme} title="Переключить тему">
            {THEME_LABEL[theme] ?? theme}
          </button>
        </div>
      </header>

      <nav className="nav">
        <NavLink to="/" end>Каталог</NavLink>
        <NavLink to="/add">Добавить игру</NavLink>
        <NavLink to="/wishlists">Списки желаемого</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<GameList />} />
        <Route path="/games/:id" element={<GameDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/add" element={<RequireAuth><GameForm /></RequireAuth>} />
        <Route path="/edit/:id" element={<RequireAuth><GameForm /></RequireAuth>} />
        <Route path="/wishlists" element={<RequireAuth><WishlistList /></RequireAuth>} />
        <Route path="/add-wishlist" element={<RequireAuth><WishlistForm /></RequireAuth>} />
        <Route path="/wishlists/:id" element={<RequireAuth><WishlistDetails /></RequireAuth>} />
      </Routes>
    </div>
  );
}

export default App;