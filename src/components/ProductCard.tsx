import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';
import type { Product, ProductVariant } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { cart, addToCart, updateQuantity } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<
    ProductVariant | undefined
  >(product.variants?.[0]);

  const activePrice = selectedVariant ? selectedVariant.price : product.price;
  const activeSize = selectedVariant ? selectedVariant.label : product.size;
  const activePromo = selectedVariant
    ? selectedVariant.promoLabel
    : product.promoLabel;

  // Misma lógica de cartKey que en CartContext.tsx
  const cartKey = selectedVariant
    ? `${product.id}-${selectedVariant.id}`
    : `${product.id}`;
  const cartItem = cart.find((item) => item.cartKey === cartKey);
  const currentQty = cartItem ? cartItem.quantity : 0;

  return (
    <article className="bg-white/90 backdrop-blur-md rounded-2xl border border-white/80 shadow-md overflow-hidden flex flex-col hover:shadow-lg transition-shadow">
      <div className="aspect-square w-full bg-sky-50/70 overflow-hidden">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-sky-400 text-sm font-medium">
            Sin imagen
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1 gap-2">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-700 font-medium">
            {product.category}
          </span>
          {activeSize && (
            <span className="text-slate-500 font-medium">{activeSize}</span>
          )}
        </div>

        <h3 className="font-semibold text-slate-800 text-base leading-snug">
          {product.name}
        </h3>

        {product.description && (
          <p className="text-sm text-slate-600 line-clamp-2">
            {product.description}
          </p>
        )}

        {/* Selector de variantes / tamaños si el producto tiene varios precios */}
        {product.variants && product.variants.length > 0 && (
          <div className="mt-1">
            <p className="text-[11px] font-semibold text-slate-500 mb-1.5">
              Elige tamaño:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {product.variants.map((variant) => {
                const isSelected = selectedVariant?.id === variant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariant(variant)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                        : 'bg-sky-50/70 text-slate-700 border-slate-200 hover:border-sky-300'
                    }`}
                  >
                    {variant.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="pt-3 mt-auto flex items-end justify-between gap-2 border-t border-slate-100">
          <div className="min-w-0">
            <span className="text-lg sm:text-xl font-bold text-slate-900 block whitespace-nowrap leading-tight">
              ${activePrice.toLocaleString('es-CL')}
            </span>
            {activePromo && (
              <span className="block text-[11px] font-semibold text-emerald-600 leading-tight mt-0.5 truncate">
                Promo: {activePromo}
              </span>
            )}
          </div>

          {currentQty === 0 ? (
            <button
              type="button"
              onClick={() => addToCart(product, selectedVariant)}
              className="shrink-0 whitespace-nowrap flex items-center gap-1.5 px-3 py-2 sm:px-3.5 rounded-xl text-sm font-medium bg-sky-600 hover:bg-sky-700 text-white transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4 shrink-0" />
              Agregar
            </button>
          ) : (
            <div className="shrink-0 flex items-center gap-1 rounded-xl border border-sky-200 bg-sky-50 p-1">
              <button
                type="button"
                onClick={() => updateQuantity(cartKey, -1)}
                aria-label={`Quitar una unidad de ${product.name}`}
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-sky-700 shadow-xs transition hover:bg-sky-100 cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>

              <span className="min-w-[1.5rem] text-center text-sm font-bold text-slate-800 tabular-nums">
                {currentQty}
              </span>

              <button
                type="button"
                onClick={() => updateQuantity(cartKey, 1)}
                aria-label={`Agregar otra unidad de ${product.name}`}
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-600 text-white transition hover:bg-sky-700 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
