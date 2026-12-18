import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { NavLink, useNavigate } from 'react-router-dom';
import { selectAllGames, selectFilters } from '../../game.centr/selectors';
import { removeGame } from '../../features/games/gamesSlice';
import {
  setSearch,
  setPlatform,
  setSortBy,
  toggleSortDir,
  toggleControllerFilter,
  resetFilters,
} from '../../features/filters/filtersSlice';
import { ConfirmModal } from '../common/Modal/Modal';
import GameAPI, { CURRENCY } from '../../service';

function GameList() {
  const games = useSelector(selectAllGames);
  const filters = useSelector(selectFilters);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const [deleteId, setDeleteId] = useState(null);
  const [deleteTitle, setDeleteTitle] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);

  const visibleGames = games
    .filter((g) => g.title.toLowerCase().includes(filters.search.toLowerCase()))
    .filter((g) => filters.platform === 'all' || g.platform === filters.platform)
    .filter((g) => !filters.onlyWithController || g.controller)
    .sort((a, b) => {
      const dir = filters.sortDir === 'asc' ? 1 : -1;
      if (filters.sortBy === 'price') return (a.price - b.price) * dir;
      if (filters.sortBy === 'title') return a.title.localeCompare(b.title) * dir;
      return (a.id - b.id) * dir;
    });

  const handleDeleteClick = (id, title) => {
    setDeleteId(id);
    setDeleteTitle(title);
    setShowConfirm(true);
  };

  const confirmDelete = () => {
    if (deleteId) {
      dispatch(removeGame(deleteId));
    }
  };

  function statusKey(status) {
    if (status === 'Доступна') return 'available';
    if (status === 'Скоро') return 'soon';
    return 'unknown';
  }

  return (
    <div className="view">
      <header className="view-header">
        <h1>Каталог игр</h1>
      </header>

      <div className="filters">
        <input
          type="text"
          className="filters__search"
          placeholder="Поиск по названию…"
          value={filters.search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
        />
        <select
          className="filters__select"
          value={filters.platform}
          onChange={(e) => dispatch(setPlatform(e.target.value))}
        >
          <option value="all">Все платформы</option>
          <option value="PC">PC</option>
          <option value="PS5">PS5</option>
          <option value="Xbox">Xbox</option>
          <option value="Switch">Switch</option>
        </select>
        <select
          className="filters__select"
          value={filters.sortBy}
          onChange={(e) => dispatch(setSortBy(e.target.value))}
        >
          <option value="id">Сортировка: ID</option>
          <option value="title">Сортировка: Название</option>
          <option value="price">Сортировка: Цена</option>
        </select>
        <button
          type="button"
          className="btn"
          onClick={() => dispatch(toggleSortDir())}
          title="Переключить направление сортировки"
        >
          {filters.sortDir === 'asc' ? '↑ По возрастанию' : '↓ По убыванию'}
        </button>
        <label className="filters__checkbox">
          <input
            type="checkbox"
            checked={filters.onlyWithController}
            onChange={() => dispatch(toggleControllerFilter())}
          />
          Контроллер
        </label>
        <button
          type="button"
          className="btn"
          onClick={() => dispatch(resetFilters())}
        >
          Сбросить
        </button>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Название</th>
            <th>Платформа</th>
            <th>Цена, {CURRENCY}</th>
            <th>Статус</th>
            <th>Контроллер</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {visibleGames.map((game) => (
            <tr
              key={game.id}
              className="row-clickable"
              onClick={() => navigate(`/games/${game.id}`)}
              style={{ cursor: 'pointer' }}
            >
              <td>{game.id}</td>
              <td>{game.title}</td>
              <td>{game.platform}</td>
              <td>
                {CURRENCY}
                {game.price.toFixed(2)}
              </td>
              <td>
                <span className={`status status-${statusKey(game.status)}`}>
                  {game.status}
                </span>
              </td>
              <td>
                {game.controller ? (
                  <span className="controller yes" title="Поддерживает геймпад">
                    Да
                  </span>
                ) : (
                  <span className="controller no" title="Только клавиатура и мышь">
                    Нет
                  </span>
                )}
              </td>
              <td>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <NavLink
                    to={`/edit/${game.id}`}
                    className="btn"
                    style={{ textDecoration: 'none' }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    Изменить
                  </NavLink>
                  <button
                    type="button"
                    className="btn danger"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteClick(game.id, game.title);
                    }}
                  >
                    Удалить
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {visibleGames.length === 0 && (
            <tr>
              <td colSpan={7} className="empty">
                Ничего не найдено
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <ConfirmModal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={confirmDelete}
        title="Удаление игры"
        message={`Удалить игру «${deleteTitle}»?`}
      />
    </div>
  );
}

export default GameList;