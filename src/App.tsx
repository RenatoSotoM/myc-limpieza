import { useState } from 'react';
import {
  ShoppingBag,
  MessageCircle,
  Banknote,
  Sparkles,
  Truck,
  ShieldCheck,
  ArrowDown,
} from 'lucide-react';
import { CartProvider } from './context/CartContext';
import { DetergentBackground } from './components/DetergentBackground';
import { DropsBackground } from './components/DropsBackground';
import { Navbar } from './components/Navbar';
import { ProductList } from './components/ProductList';
import { CartDrawer } from './components/CartDrawer';
import { SideMenu } from './components/SideMenu';
import { InfoSections } from './components/InfoSections';
import { STORE_CONFIG } from './data/products';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const whatsappDirectUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hola! Quisiera hacer una consulta sobre los productos de limpieza.'
  )}`;

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col relative">
        {/* Fondos animados detrás de todo */}
        <DetergentBackground />
        <DropsBackground />

        <Navbar onOpenMenu={() => setIsMenuOpen(true)} />
        <SideMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

        <main className="flex-1 relative z-10">
          {/* 1. HERO / INICIO */}
          <section
            id="inicio"
            className="min-h-[82vh] max-w-6xl mx-auto px-4 flex flex-col items-center justify-center text-center py-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-sm text-sky-700 text-xs font-semibold border border-sky-100 shadow-sm mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              Limpieza rendidora para tu hogar o negocio
            </span>

            <img
              src="/logo-myc.jpg"
              alt={STORE_CONFIG.name}
              className="w-full max-w-2xl h-auto rounded-3xl shadow-xl border border-white/80 mb-6"
            />

            <p className="mt-4 text-slate-700 max-w-xl mx-auto text-base sm:text-lg font-medium">
              Elige tus productos, arma tu carrito y coordina tu pedido directo
              por WhatsApp. Pago en efectivo o transferencia.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#catalogo"
                className="px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold shadow-md transition-colors flex items-center gap-2"
              >
                <ShoppingBag className="w-5 h-5" />
                Ver catálogo
              </a>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-white/90 hover:bg-white text-emerald-700 font-semibold border border-emerald-200 shadow-sm transition-colors flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Escribir por WhatsApp
              </a>
            </div>

            <a
              href="#catalogo"
              className="mt-14 inline-flex flex-col items-center gap-1 text-slate-700 hover:text-sky-700 text-xs font-medium transition-colors"
            >
              <span>Desliza para explorar</span>
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </a>
          </section>

          {/* 2. CATÁLOGO */}
          <section id="catalogo" className="scroll-mt-20 py-12">
            <div className="max-w-6xl mx-auto px-4 text-center mb-4">
              <h2 className="text-3xl font-bold text-slate-900">
                Nuestro Catálogo
              </h2>
              <p className="text-slate-700 mt-1 text-sm sm:text-base">
                Filtra por categoría y agrega lo que necesites al carrito.
              </p>
            </div>
            <ProductList />
          </section>

          {/* 3. ¿CÓMO COMPRAR? */}
          <section
            id="como-comprar"
            className="scroll-mt-20 max-w-6xl mx-auto px-4 py-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900">
                ¿Cómo hacer tu pedido?
              </h2>
              <p className="text-slate-700 mt-2 text-sm sm:text-base">
                Sin cuentas ni pasarelas de pago complicadas. En solo 3 pasos:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  step: '1',
                  icon: ShoppingBag,
                  title: 'Arma tu carrito',
                  desc: 'Selecciona tus productos y ajusta las cantidades que necesites.',
                },
                {
                  step: '2',
                  icon: Banknote,
                  title: 'Elige cómo pagar',
                  desc: 'Selecciona pago en efectivo o transferencia bancaria dentro del carrito.',
                },
                {
                  step: '3',
                  icon: MessageCircle,
                  title: 'Envía por WhatsApp',
                  desc: 'El detalle y total se generan solos para coordinar tu entrega al tiro.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="bg-white/85 backdrop-blur-md border border-white/80 rounded-2xl p-6 shadow-md text-center"
                >
                  <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
                    Paso {item.step}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 mt-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. BENEFICIOS */}
          <section
            id="beneficios"
            className="scroll-mt-20 max-w-6xl mx-auto px-4 py-16"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-white/80 shadow-sm flex items-start gap-4">
                <div className="p-3 rounded-xl bg-cyan-100 text-cyan-700 shrink-0">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Calidad rendidora</h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Productos seleccionados para un uso diario efectivo en ropa,
                    baños y cocina.
                  </p>
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-white/80 shadow-sm flex items-start gap-4">
                <div className="p-3 rounded-xl bg-emerald-100 text-emerald-700 shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Pago seguro</h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Pagas en efectivo o por transferencia una vez que coordinas
                    directamente con nosotros.
                  </p>
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-white/80 shadow-sm flex items-start gap-4">
                <div className="p-3 rounded-xl bg-sky-100 text-sky-700 shrink-0">
                  <Truck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Atención directa</h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Sin bots ni formularios largos: conversas directo por
                    WhatsApp para dudas y entregas.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 5. NOSOTROS, SUGERENCIAS Y CONTACTO */}
          <div className="max-w-6xl mx-auto px-4 pb-20">
            <InfoSections />
          </div>
        </main>

        <footer className="relative z-10 py-6 text-center text-sm text-slate-600 bg-white/70 backdrop-blur-sm border-t border-white/60">
          © {new Date().getFullYear()} {STORE_CONFIG.name}
        </footer>

        <CartDrawer />
      </div>
    </CartProvider>
  );
}
