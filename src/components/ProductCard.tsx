import { Plus, Check } from 'lucide-react';
import { useState } from 'react';
import type { Product, ProductVariant } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState<
    ProductVariant | undefined
  >(product.variants?.[0]);

    const activePrice = selectedVariant ? selectedVariant.price : product.price;
  const activeSize = selectedVariant ? selectedVariant.label : product.size;
  const activePromo = selectedVariant
    ? selectedVariant.promoLabel
    : product.promoLabel;


  const handleAdd = () => {
    addToCart(product, selectedVariant);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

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

          <button
            type="button"
            onClick={handleAdd}
            className={`shrink-0 whitespace-nowrap flex items-center gap-1.5 px-3 py-2 sm:px-3.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
              added
                ? 'bg-emerald-500 text-white'
                : 'bg-sky-600 hover:bg-sky-700 text-white'
            }`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4 shrink-0" />
                Agregado
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 shrink-0" />
                Agregar
              </>
            )}
          </button>
        </div>

      </div>
    </article>
  );
}
