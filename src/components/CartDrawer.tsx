import { useState } from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  MessageCircle,
  Banknote,
  Landmark,
  ShoppingBag,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { STORE_CONFIG } from '../data/products';
import type { PaymentMethod } from '../types';

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    getItemSubtotal,
    totalPrice,
  } = useCart();

  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>('Transferencia');
  const [customerName, setCustomerName] = useState('');

  const [deliveryMethod, setDeliveryMethod] = useState<'retiro' | 'despacho'>('retiro');
const [address, setAddress] = useState('');


  if (!isCartOpen) return null;

  const generateWhatsAppLink = () => {
    const itemsText = cart
      .map(
        (item) =>
          `- ${item.quantity}x ${item.name}${item.size ? ` (${item.size})` : ''}: $${getItemSubtotal(
            item
          ).toLocaleString('es-CL')}`
      )
      .join('\n');

    const greeting = customerName.trim()
      ? `Hola! Soy ${customerName.trim()}, quiero hacer el siguiente pedido:`
      : 'Hola! Quiero hacer el siguiente pedido:';

    const deliveryText =
  deliveryMethod === 'retiro'
    ? '*Entrega:* Retiro en dirección'
    : `*Entrega:* Despacho a domicilio${address.trim() ? ` (${address.trim()})` : ''}`;


        const message =
      `${greeting}\n\n` +
      `${itemsText}\n\n` +
      `*Total:* $${totalPrice.toLocaleString('es-CL')}\n` +
      `*Método de pago:* ${paymentMethod}\n` +
      `${deliveryText}\n` +
      `Quedo atento/a para coordinar.`;


    return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Fondo oscuro */}
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Panel lateral */}
      <aside className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        {/* Cabecera */}
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-sky-600" />
            <h2 className="font-bold text-slate-800 text-lg">Tu Pedido</h2>
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
            aria-label="Cerrar carrito"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Lista de productos */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 text-slate-500">
              <ShoppingBag className="w-12 h-12 mx-auto mb-3 text-slate-300" />
              <p className="font-medium text-slate-600">Tu carrito está vacío</p>
              <p className="text-sm mt-1">
                Agrega productos del catálogo para armar tu pedido.
              </p>
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div
                  key={item.cartKey}
                  className="flex gap-3 p-3 rounded-xl border border-slate-100 bg-slate-50/60"
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-sky-50 shrink-0">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[10px] text-sky-400">
                        Sin foto
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold text-slate-800 leading-snug">
                          {item.name}
                        </h3>
                        {item.size && (
                          <span className="text-xs text-slate-500">
                            {item.size}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartKey)}
                        className="text-slate-400 hover:text-rose-500 cursor-pointer"
                        aria-label="Eliminar producto"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 mt-0.5">
                      <p className="text-sm font-bold text-sky-700">
                        ${getItemSubtotal(item).toLocaleString('es-CL')}
                      </p>
                      {item.promoLabel && (
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700">
                          {item.promoLabel}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 mt-2">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartKey, -1)}
                        className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                        aria-label="Disminuir cantidad"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-sm font-semibold w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartKey, 1)}
                        className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                        aria-label="Aumentar cantidad"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={clearCart}
                className="w-full py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Vaciar carrito
              </button>
            </>
          )}
        </div>

        {/* Pie del carrito: método de pago + WhatsApp */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-slate-100 bg-slate-50/70 space-y-4">
            <div>
              <label
                htmlFor="customer-name"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                Tu nombre (opcional)
              </label>
              <input
                id="customer-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Ej: Orlando"
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div className="mb-4">
  <p className="text-xs font-semibold text-slate-600 mb-2">
    ¿Cómo recibes tu pedido?
  </p>
  <div className="grid grid-cols-2 gap-2">
    <button
      type="button"
      onClick={() => setDeliveryMethod('retiro')}
      className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
        deliveryMethod === 'retiro'
          ? 'bg-sky-600 text-white border-sky-600'
          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
      }`}
    >
      Retiro en dirección
    </button>

    <button
      type="button"
      onClick={() => setDeliveryMethod('despacho')}
      className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
        deliveryMethod === 'despacho'
          ? 'bg-sky-600 text-white border-sky-600'
          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
      }`}
    >
      Despacho a domicilio
    </button>
  </div>

  {deliveryMethod === 'despacho' && (
    <input
      type="text"
      value={address}
      onChange={(e) => setAddress(e.target.value)}
      placeholder="Tu dirección o referencia (opcional)"
      className="mt-2 w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
    />
  )}
</div>


            <div>
              <p className="text-xs font-semibold text-slate-600 mb-2">
                Método de pago
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('Transferencia')}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-sm font-medium border transition-all cursor-pointer ${
                    paymentMethod === 'Transferencia'
                      ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300'
                  }`}
                >
                  <Landmark className="w-4 h-4" />
                  Transferencia
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('Efectivo')}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-sm font-medium border transition-all cursor-pointer ${
                    paymentMethod === 'Efectivo'
                      ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300'
                  }`}
                >
                  <Banknote className="w-4 h-4" />
                  Efectivo
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-200">
              <span className="text-sm font-medium text-slate-600">Total</span>
              <span className="text-2xl font-bold text-slate-900">
                ${totalPrice.toLocaleString('es-CL')}
              </span>
            </div>

            <a
              href={generateWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Pedir por WhatsApp
            </a>
          </div>
        )}
      </aside>
    </div>
  );
}
