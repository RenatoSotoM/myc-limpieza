import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { CartItem, Product, ProductVariant } from '../types';

interface CartContextType {
  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (product: Product, variant?: ProductVariant) => void;
  removeFromCart: (cartKey: string) => void;
  updateQuantity: (cartKey: string, delta: number) => void;
  clearCart: () => void;
  getItemSubtotal: (item: CartItem) => number;
  totalItems: number;
  totalPrice: number;
}

const STORAGE_KEY = 'myc_limpieza_cart_v2';

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Seguimos operando en memoria
    }
  }, [cart]);

  const getItemSubtotal = (item: CartItem) => {
    if (item.pairPrice && item.quantity >= 2) {
      const pairs = Math.floor(item.quantity / 2);
      const remainder = item.quantity % 2;
      return pairs * item.pairPrice + remainder * item.price;
    }
    return item.price * item.quantity;
  };

    const addToCart = (product: Product, variant?: ProductVariant) => {
    const cartKey = variant ? `${product.id}-${variant.id}` : `${product.id}`;

    setCart((prev) => {
      const exists = prev.find((item) => item.cartKey === cartKey);
      if (exists) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...prev,
        {
          cartKey,
          id: product.id,
          name: product.name,
          price: variant ? variant.price : product.price,
          category: product.category,
          size: variant ? variant.label : product.size,
          image: product.image,
          quantity: 1,
          promoLabel: variant ? variant.promoLabel : product.promoLabel,
          pairPrice: variant ? variant.pairPrice : product.pairPrice,
        },
      ];
    });
  };


  const removeFromCart = (cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const updateQuantity = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => setCart([]);

  const totalItems = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const totalPrice = useMemo(
    () => cart.reduce((acc, item) => acc + getItemSubtotal(item), 0),
    [cart]
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getItemSubtotal,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart debe usarse dentro de un CartProvider');
  }
  return context;
}
