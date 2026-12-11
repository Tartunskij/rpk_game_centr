import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { loginUser, clearError } from '../game.centr/authSlice';
import { selectAuthError } from '../game.centr/selectors';

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const error = useSelector(selectAuthError);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const emailRef = useRef(null);

  useEffect(() => {
    dispatch(clearError());
    emailRef.current?.focus();
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) return;

    setSubmitting(true);
    const ok = await dispatch(loginUser({ email, password }));
    setSubmitting(false);

    if (ok) {
      const from = location.state?.from || '/';
      navigate(from, { replace: true });
    }
  };

  return (
    <div className="view">
      <h1>Вход</h1>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <label>
          Email
          <input
            ref={emailRef}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </label>

        <label>
          Пароль
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </label>

        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}

        <div className="form-actions">
          <button type="button" className="btn" onClick={() => navigate('/')}>
            Отмена
          </button>
          <button type="submit" className="btn primary" disabled={submitting}>
            {submitting ? 'Входим…' : 'Войти'}
          </button>
        </div>
      </form>

      <p style={{ marginTop: 16, fontSize: 14 }}>
        Нет аккаунта? <Link to="/register" className="link">Зарегистрироваться</Link>
      </p>
    </div>
  );
}

export default Login;