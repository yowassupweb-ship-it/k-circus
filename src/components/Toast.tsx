import { Link } from 'react-router-dom';
import { Check, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function Toast() {
  const { toast, dismissToast, count } = useCart();
  if (!toast) return null;
  return (
    <div className="toast" role="status" aria-live="polite" key={toast.id}>
      <span className="toast__icon" aria-hidden="true">
        <Check size={15} />
      </span>
      <span className="toast__text">{toast.message}</span>
      <Link to="/cart" className="toast__link" onClick={dismissToast}>
        Корзина ({count})
      </Link>
      <button type="button" className="toast__close" onClick={dismissToast} aria-label="Закрыть уведомление">
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
}
