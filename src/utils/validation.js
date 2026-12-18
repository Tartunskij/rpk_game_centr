export const TITLE_MIN = 1;
export const TITLE_MAX = 100;
export const PRICE_MAX = 100000;

const HAS_ALNUM = /[\p{L}\p{N}]/u;

export function validateTitle(raw) {
  const value = raw.trim();

  if (!value) return 'Введите название игры';
  if (value.length < TITLE_MIN) return `Минимум ${TITLE_MIN} символа`;
  if (value.length > TITLE_MAX) return `Максимум ${TITLE_MAX} символов`;
  if (!HAS_ALNUM.test(value)) return 'Название должно содержать буквы или цифры';

  return null;
}

export function validatePrice(raw) {
  if (raw === '' || raw == null) return 'Введите цену';

  const value = Number(raw);

  if (!Number.isFinite(value)) return 'Цена должна быть числом';
  if (value < 0) return 'Цена не может быть отрицательной';
  if (value > PRICE_MAX) return `Цена не может превышать ${PRICE_MAX}`;

  if (typeof raw === 'string' && raw.includes('.')) {
    const decimals = raw.split('.')[1];
    if (decimals && decimals.length > 2) return 'Не более 2 знаков после запятой';
  }

  return null;
}

export function validateGame({ title, price }) {
  return {
    title: validateTitle(title),
    price: validatePrice(price),
  };
}

export function hasErrors(errors) {
  return Object.values(errors).some(Boolean);
}