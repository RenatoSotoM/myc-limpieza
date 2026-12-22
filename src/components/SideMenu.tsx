import {
  X,
  Home,
  ShoppingBag,
  Users,
  Phone,
  MessageSquarePlus,
  Sparkles,
} from 'lucide-react';

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MENU_LINKS = [
  { label: 'Inicio', href: '#inicio', icon: Home },
  { label: 'Catálogo', href: '#catalogo', icon: ShoppingBag },
  { label: 'Nosotros', href: '#nosotros', icon: Users },
  { label: 'Sugerencias', href: '#sugerencias', icon: MessageSquarePlus },
  { label: 'Contacto', href: '#contacto', icon: Phone },
];

export function SideMenu({ isOpen, onClose }: SideMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-start">
      {/* Fondo oscuro al abrir el menú */}
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Panel lateral */}
      <aside className="relative w-72 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-sky-600 text-white flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="font-bold text-slate-800 text-sm">
              M&C Productos de Limpieza
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
            aria-label="Cerrar menú"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1.5">
          {MENU_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-700 font-medium hover:bg-sky-50 hover:text-sky-700 transition-colors"
              >
                <Icon className="w-5 h-5 text-sky-600" />
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100 text-xs text-slate-500">
          ¿Buscas un producto que no ves en el catálogo? Déjanos tu sugerencia y
          haremos lo posible por traerlo.
        </div>
      </aside>
    </div>
  );
}
