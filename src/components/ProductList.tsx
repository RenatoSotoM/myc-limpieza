import { useState } from 'react';
import { PackageOpen } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';

export function ProductList() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const filteredProducts =
    selectedCategory === 'Todos'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      {/* Filtro de categorías */}
      <div className="flex flex-wrap gap-2 mb-8">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
              selectedCategory === category
                ? 'bg-sky-600 text-white shadow-sm'
                : 'bg-white/85 backdrop-blur-sm text-slate-700 hover:bg-white border border-sky-100'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Grilla o estado vacío */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="bg-white/85 backdrop-blur-md border border-white/80 rounded-2xl p-12 text-center shadow-sm max-w-md mx-auto my-12">
          <PackageOpen className="w-12 h-12 text-sky-400 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-slate-800 mb-1">
            Aún no hay productos
          </h3>
          <p className="text-sm text-slate-600">
            Cuando agregues productos en{' '}
            <code className="bg-sky-50 text-sky-700 px-1.5 py-0.5 rounded">
              src/data/products.ts
            </code>
            , aparecerán aquí.
          </p>
        </div>
      )}
    </section>
  );
}
