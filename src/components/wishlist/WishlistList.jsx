import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useMemo, useState } from 'react';
import {
  selectWishlists,
  selectWishlistItems,
} from '../../game.centr/selectors';
import { removeWishlist } from '../../game.centr/wishlistsSlice';
import { removeAllGamesFromWishlist } from '../../features/wishlist/wishlistItemsSlice';
import GameAPI from '../../service';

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

function coverColor(title) {
  return COVER_COLORS[hashString(title) % COVER_COLORS.length];
}

function initials(title) {
  const words = title.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function pluralGames(n) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return 'игра';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return 'игры';
  return 'игр';
}

function EmptyIcon() {
  return (
    <svg
      className="empty-state__icon"
      width="56"
      height="56"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18" />
      <path d="M9 4v5" />
      <path d="M8 14h8" />
      <path d="M8 17h5" />
    </svg>
  );
}

function WishlistList() {
  const wishlists = useSelector(selectWishlists);
  const wishlistItems = useSelector(selectWishlistItems);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [leavingId, setLeavingId] = useState(null);

  const gamesByList = useMemo(() => {
    const map = new Map();
    for (const { wishlistId, gameId } of wishlistItems) {
      if (!map.has(wishlistId)) map.set(wishlistId, []);
      map.get(wishlistId).push(gameId);
    }
    return map;
  }, [wishlistItems]);

  const allGames = GameAPI.all();
  const gamesById = useMemo(
    () => new Map(allGames.map((g) => [g.id, g])),
    [allGames]
  );

  const openList = (id) => {
    setLeavingId(id);
    setTimeout(() => navigate(`/wishlists/${id}`), 180);
  };

  const handleDelete = (e, id, title) => {
    e.stopPropagation();
    const ok = window.confirm(`Удалить список «${title}»?`);
    if (!ok) return;
    dispatch(removeAllGamesFromWishlist(id));
    dispatch(removeWishlist(id));
  };

  return (
    <div className="view">
      <header className="view-header">
        <h1>Списки желаемого</h1>
        <button
          type="button"
          className="btn primary"
          onClick={() => navigate('/add-wishlist')}
        >
          + Новый список
        </button>
      </header>

      {wishlists.length === 0 ? (
        <div className="empty-state">
          <EmptyIcon />
          <p>Списков пока нет</p>
          <button
            type="button"
            className="btn primary"
            onClick={() => navigate('/add-wishlist')}
          >
            Создать первый список
          </button>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlists.map((list) => {
            const gameIds = gamesByList.get(list.id) ?? [];
            const games = gameIds.map((id) => gamesById.get(id)).filter(Boolean);
            const color = coverColor(list.title);

            return (
              <article
                key={list.id}
                className={`wishlist-card ${leavingId === list.id ? 'is-leaving' : ''}`}
                onClick={() => openList(list.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openList(list.id);
                  }
                }}
                aria-label={`Открыть список ${list.title}`}
              >
                <div
                  className="wishlist-card__cover"
                  style={{
                    background: color.bg,
                    color: color.fg,
                    borderColor: color.bd,
                  }}
                  aria-hidden="true"
                >
                  {initials(list.title)}
                </div>

                <div className="wishlist-card__body">
                  <h2 className="wishlist-card__title">{list.title}</h2>
                  <p className="wishlist-card__count">
                    {games.length === 0
                      ? 'Пока пусто'
                      : `${games.length} ${pluralGames(games.length)}`}
                  </p>

                  {games.length > 0 && (
                    <div className="wishlist-card__preview" aria-hidden="true">
                      {games.slice(0, 3).map((g) => (
                        <span
                          key={g.id}
                          className="wishlist-card__chip"
                          title={g.title}
                        >
                          {g.title.slice(0, 2).toUpperCase()}
                        </span>
                      ))}
                      {games.length > 3 && (
                        <span className="wishlist-card__chip wishlist-card__chip--more">
                          +{games.length - 3}
                        </span>
                      )}
                    </div>
                  )}

                  <span className="wishlist-card__cta">Открыть →</span>
                </div>

                <button
                  type="button"
                  className="wishlist-card__delete"
                  onClick={(e) => handleDelete(e, list.id, list.title)}
                  title="Удалить список"
                  aria-label={`Удалить список ${list.title}`}
                >
                  ✕
                </button>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default WishlistList;