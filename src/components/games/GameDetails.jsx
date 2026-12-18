import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useState } from 'react';
import GameAPI, { CURRENCY } from '../../service';
import { 
  selectWishlists, 
  selectIsAuthenticated,
  selectCartItems 
} from '../../game.centr/selectors';
import { addGameToWishlist, removeGameFromWishlist } from '../../features/wishlist/wishlistItemsSlice';
import { addToCart, removeFromCart } from '../../features/cart/cartSlice';

const COVER_COLORS = [
  { bg: 'rgba(170, 59, 255, 0.14)', fg: '#aa3bff', bd: 'rgba(170, 59, 255, 0.35)' },
  { bg: 'rgba(59, 130, 246, 0.14)', fg: '#3b82f6', bd: 'rgba(59, 130, 246, 0.35)' },
  { bg: 'rgba(16, 185, 129, 0.14)', fg: '#10b981', bd: 'rgba(16, 185, 129, 0.35)' },
  { bg: 'rgba(245, 158, 11, 0.14)', fg: '#f59e0b', bd: 'rgba(245, 158, 11, 0.35)' },
  { bg: 'rgba(236, 72, 153, 0.14)', fg: '#ec4899', bd: 'rgba(236, 72, 153, 0.35)' },
  { bg: 'rgba(6, 182, 212, 0.14)', fg: '#06b6d4', bd: 'rgba(6, 182, 212, 0.35)' },
];

function hashString(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

const coverColor = (title) => COVER_COLORS[hashString(title) % COVER_COLORS.length];
const initials = (title) => {
  const w = title.trim().split(/\s+/).filter(Boolean);
  if (!w.length) return '?';
  if (w.length === 1) return w[0].slice(0, 2).toUpperCase();
  return (w[0][0] + w[1][0]).toUpperCase();
};

function GameDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const gameId = Number(id);
  const game = GameAPI.get(gameId);
  const isAuth = useSelector(selectIsAuthenticated);
  const wishlists = useSelector(selectWishlists);
  const wishlistItems = useSelector((state) => state.wishlistItems.items);
  const cartItems = useSelector(selectCartItems);
  
  const [selectedList, setSelectedList] = useState(wishlists[0]?.id ?? '');

  if (!game) {
    return (
      <div className="view">
        <p className="loading">Игра не найдена</p>
        <button className="btn" onClick={() => navigate('/')}>← В каталог</button>
      </div>
    );
  }

  const color = coverColor(game.title);
  const inList = wishlistItems.some(
    (i) => i.wishlistId === Number(selectedList) && i.gameId === gameId
  );
  
  const inCart = cartItems.some((item) => item.id === gameId);

  const toggleWishlist = () => {
    if (!selectedList) return;
    const payload = { wishlistId: Number(selectedList), gameId };
    if (inList) dispatch(removeGameFromWishlist(payload));
    else dispatch(addGameToWishlist(payload));
  };

  const toggleCart = () => {
    if (inCart) {
      dispatch(removeFromCart(gameId));
    } else {
      dispatch(addToCart({ id: gameId, title: game.title, price: game.price }));
    }
  };

  return (
    <div className="view">
      <header className="view-header">
        <Link to="/" className="link" style={{ fontSize: 14 }}>← Назад в каталог</Link>
      </header>

      <div className="game-details">
        <div
          className="game-details__cover"
          style={{ background: color.bg, color: color.fg, borderColor: color.bd }}
          aria-hidden="true"
        >
          {initials(game.title)}
        </div>
        
        <div className="game-details__body">
          <h1>{game.title}</h1>
          <p className="game-details__meta">
            <span className={`status status-${game.status === 'Доступна' ? 'available' : 'soon'}`}>
              {game.status}
            </span>
            <span> · {game.platform}</span>
            {game.controller && <span> · Контроллер</span>}
          </p>
          <p className="game-details__price">{CURRENCY}{game.price.toFixed(2)}</p>
          
          <div className="game-details__actions">
            {/* Кнопка корзины */}
            <button
              type="button"
              className={inCart ? 'btn danger' : 'btn primary'}
              onClick={toggleCart}
            >
              {inCart ? 'Убрать из корзины' : 'В корзину'}
            </button>
            
            {isAuth ? (
              <>
                {wishlists.length > 0 && (
                  <div className="game-details__wishlist">
                    <select
                      value={selectedList}
                      onChange={(e) => setSelectedList(e.target.value)}
                    >
                      {wishlists.map((l) => (
                        <option key={l.id} value={l.id}>{l.title}</option>
                      ))}
                    </select>
                    <button
                      type="button"
                      className={inList ? 'btn' : 'btn primary'}
                      onClick={toggleWishlist}
                    >
                      {inList ? 'Убрать из списка' : 'В избранное'}
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  className="btn"
                  onClick={() => navigate(`/edit/${game.id}`)}
                >
                  Редактировать
                </button>
              </>
            ) : (
              <p style={{ fontSize: 14 }}>
                <Link to="/login" className="link">Войдите</Link>, чтобы добавить в избранное.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default GameDetails;