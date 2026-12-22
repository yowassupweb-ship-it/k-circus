import { Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import type { Product } from '../data/shop';

export function BookCartButton({ book, secondary = false }: { book: Product; secondary?: boolean }) {
  const { add, items } = useCart();
  const qty = items.find(item => item.id === book.id)?.qty ?? 0;
  const Icon = qty ? Plus : ShoppingBag;
  return (
    <button type="button" className={`btn btn--${secondary && !qty ? 'secondary' : 'primary'} btn--sm`}
      onClick={() => add(book.id)}>
      <Icon size={16} aria-hidden="true" />
      {qty ? `В корзине (${qty})` : 'В корзину'}
      <span className="sr-only">{qty ? '. Добавить ещё' : ''} «{book.title}»</span>
    </button>
  );
}
