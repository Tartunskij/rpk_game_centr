import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser, clearError } from '../game.centr/authSlice';
import { selectAuthError } from '../game.centr/selectors';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const error = useSelector(selectAuthError);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const nameRef = useRef(null);

  useEffect(() => {
    dispatch(clearError());
    nameRef.current?.focus();
  }, [dispatch]);

  const errors = {
    name: !name.trim() ? 'Введите имя' : name.trim().length < 2 ? 'Минимум 2 символа' : null,
    email: !email.trim() ? 'Введите email' : !EMAIL_RE.test(email) ? 'Некорректный email' : null,
    password: !password ? 'Введите пароль' : password.length < 6 ? 'Минимум 6 символов' : null,
    confirm: confirm !== password ? 'Пароли не совпадают' : null,
  };
  const hasErrors = Object.values(errors).some(Boolean);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (hasErrors) return;

    setSubmitting(true);
    const ok = await dispatch(registerUser({ name, email, password }));
    setSubmitting(false);

    if (ok) navigate('/');
  };

  const show = (field) => submitted && errors[field];

  return (
    <div className="view">
      <h1>Регистрация</h1>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <label>
          Имя
          <input ref={nameRef} type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="nickname" />
          {show('name') && <span className="field-error" role="alert">{errors.name}</span>}
        </label>

        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          {show('email') && <span className="field-error" role="alert">{errors.email}</span>}
        </label>

        <label>
          Пароль
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" />
          {show('password') && <span className="field-error" role="alert">{errors.password}</span>}
        </label>

        <label>
          Повторите пароль
          <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" />
          {show('confirm') && <span className="field-error" role="alert">{errors.confirm}</span>}
        </label>

        {error && <p className="field-error" role="alert">{error}</p>}

        <div className="form-actions">
          <button type="button" className="btn" onClick={() => navigate('/')}>Отмена</button>
          <button type="submit" className="btn primary" disabled={submitting}>
            {submitting ? 'Создаём…' : 'Зарегистрироваться'}
          </button>
        </div>
      </form>

      <p style={{ marginTop: 16, fontSize: 14 }}>
        Уже есть аккаунт? <Link to="/login" className="link">Войти</Link>
      </p>
    </div>
  );
}

export default Register;