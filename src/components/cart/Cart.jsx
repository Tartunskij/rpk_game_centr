import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { selectCartItems, selectCartTotal, selectCartCount } from '../../game.centr/selectors';
import { removeFromCart, clearCart } from '../../features/cart/cartSlice';
import { ConfirmModal } from '../common/Modal/Modal';

const CURRENCY = '$';

function Cart() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const count = useSelector(selectCartCount);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  if (items.length === 0) {
    return (
      <div className="view">
        <h1>Корзина</h1>
        <div className="empty-state">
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
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          <p>Корзина пуста</p>
          <button
            type="button"
            className="btn primary"
            onClick={() => navigate('/')}
          >
            Перейти в каталог
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="view">
      <header className="view-header">
        <h1>Корзина ({count})</h1>
        <button 
          type="button" 
          className="btn danger"
          onClick={() => setShowClearConfirm(true)}
        >
          Очистить корзину
        </button>
      </header>

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Название</th>
            <th>Цена, {CURRENCY}</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.title}</td>
              <td>{CURRENCY}{item.price.toFixed(2)}</td>
              <td>
                <button
                  type="button"
                  className="btn danger"
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  Удалить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="2" style={{ textAlign: 'right', fontWeight: 600 }}>
              Итого:
            </td>
            <td colSpan="2" style={{ fontWeight: 600, fontSize: '18px' }}>
              {CURRENCY}{total.toFixed(2)}
            </td>
          </tr>
        </tfoot>
      </table>

      <ConfirmModal
        isOpen={showClearConfirm}
        onClose={() => setShowClearConfirm(false)}
        onConfirm={() => dispatch(clearCart())}
        title="Очистка корзины"
        message="Удалить все товары из корзины?"
      />
    </div>
  );
}

export default Cart;