import { ShoppingCart, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { STORE_CONFIG } from '../data/products';

interface NavbarProps {
  onOpenMenu: () => void;
}

export function Navbar({ onOpenMenu }: NavbarProps) {
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-sky-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenMenu}
            className="p-2 rounded-xl text-slate-700 hover:bg-sky-100/80 transition-colors cursor-pointer"
            aria-label="Abrir menú"
          >
            <Menu className="w-6 h-6" />
          </button>

          <a href="#inicio" className="flex items-center gap-2.5">
            <img
              src="public/logo-myc.jpg"
              alt={STORE_CONFIG.name}
              className="h-10 w-auto rounded-lg object-contain shadow-sm"
            />
            <span className="hidden sm:inline font-bold text-slate-800 text-lg tracking-tight">
              {STORE_CONFIG.name}
            </span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="relative flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-xl font-medium transition-colors cursor-pointer shadow-sm"
          aria-label="Abrir carrito"
        >
          <ShoppingCart className="w-5 h-5" />
          <span className="hidden sm:inline">Carrito</span>
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shadow">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
