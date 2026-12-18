import { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectGameById } from '../../game.centr/selectors';
import { addGame, updateGame } from '../../features/games/gamesSlice';
import { validateGame, hasErrors, TITLE_MAX, PRICE_MAX } from './validation';
import GameAPI, { CURRENCY } from '../../service';

function GameForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const game = useSelector((state) => selectGameById(state, id));
  const dispatch = useDispatch();
  
  const [title, setTitle] = useState('');
  const [platform, setPlatform] = useState('PC');
  const [price, setPrice] = useState('');
  const [status, setStatus] = useState('Доступна');
  const [controller, setController] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  
  const titleInputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isEdit && game) {
      setTitle(game.title);
      setPlatform(game.platform);
      setPrice(String(game.price));
      setStatus(game.status);
      setController(game.controller);
    }
    titleInputRef.current?.focus();
  }, [id, isEdit, game]);

  useEffect(() => {
    setErrors(validateGame({ title, price }));
  }, [title, price]);

  const showError = (field) => (submitted || touched[field]) && errors[field];
  const markTouched = (field) =>
    setTouched((prev) => ({ ...prev, [field]: true }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    
    const nextErrors = validateGame({ title, price });
    setErrors(nextErrors);
    setTouched({ title: true, price: true });
    
    if (hasErrors(nextErrors)) {
      if (nextErrors.title) titleInputRef.current?.focus();
      return;
    }

    const payload = {
      title: title.trim(),
      platform,
      price: Number(price),
      status,
      controller,
    };

    if (isEdit) {
      dispatch(updateGame({ ...payload, id: Number(id) }));
    } else {
      dispatch(addGame(payload));
    }
    
    navigate('/');
  };

  return (
    <div className="view">
      <h1>{isEdit ? 'Редактировать игру' : 'Новая игра'}</h1>
      
      <form className="form" onSubmit={handleSubmit} noValidate>
        <label>
          Название
          <input
            ref={titleInputRef}
            type="text"
            value={title}
            maxLength={TITLE_MAX + 20}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={() => markTouched('title')}
            aria-invalid={Boolean(showError('title'))}
            aria-describedby={showError('title') ? 'title-error' : undefined}
            className={showError('title') ? 'input-invalid' : undefined}
          />
          {showError('title') && (
            <span id="title-error" className="field-error" role="alert">
              {errors.title}
            </span>
          )}
        </label>

        <label>
          Платформа
          <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
            <option>PC</option>
            <option>PS5</option>
            <option>Xbox</option>
            <option>Switch</option>
          </select>
        </label>

        <label>
          Цена, {CURRENCY}
          <input
            type="number"
            min="0"
            max={PRICE_MAX}
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            onBlur={() => markTouched('price')}
            aria-invalid={Boolean(showError('price'))}
            aria-describedby={showError('price') ? 'price-error' : undefined}
            className={showError('price') ? 'input-invalid' : undefined}
          />
          {showError('price') && (
            <span id="price-error" className="field-error" role="alert">
              {errors.price}
            </span>
          )}
        </label>

        <label>
          Статус
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>Доступна</option>
            <option>Скоро</option>
          </select>
        </label>

        <label className="checkbox">
          <input
            type="checkbox"
            checked={controller}
            onChange={(e) => setController(e.target.checked)}
          />
          Поддерживает контроллер
        </label>

        <div className="form-actions">
          <button type="button" className="btn" onClick={() => navigate('/')}>
            Отмена
          </button>
          <button type="submit" className="btn primary">
            {isEdit ? 'Сохранить изменения' : 'Сохранить'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default GameForm;