import { useState, type FormEvent } from 'react';
import {
  Users,
  MessageSquarePlus,
  Send,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { STORE_CONFIG } from '../data/products';

export function InfoSections() {
  const [name, setName] = useState('');
  const [suggestion, setSuggestion] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!suggestion.trim()) return;

    const text =
      `Hola! Tengo una sugerencia de producto para ${STORE_CONFIG.name}:\n\n` +
      (name.trim() ? `*Cliente:* ${name.trim()}\n` : '') +
      `*Producto / sugerencia:* ${suggestion.trim()}`;

    const url = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;

    window.open(url, '_blank', 'noopener,noreferrer');
    setSent(true);
    setSuggestion('');
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <div className="space-y-12 mt-16">
      {/* Sección Nosotros */}
      <section
        id="nosotros"
        className="scroll-mt-24 bg-white/85 backdrop-blur-md border border-white/80 rounded-3xl shadow-md p-6 sm:p-8"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Nosotros</h2>
        </div>

        <p className="text-slate-600 leading-relaxed max-w-2xl">
          En <strong className="text-slate-800">{STORE_CONFIG.name}</strong>{' '}
          acercamos productos de aseo para el hogar y cuidado personal de buena
          calidad a precios convenientes. Trabajamos con atención directa por
          WhatsApp para que tu pedido sea rápido, simple y sin comisiones
          intermedias.
        </p>
      </section>

      {/* Sección Sugerencias (captación de demanda) */}
      <section
        id="sugerencias"
        className="scroll-mt-24 bg-white/85 backdrop-blur-md border border-white/80 rounded-3xl shadow-md p-6 sm:p-8"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <MessageSquarePlus className="w-5 h-5" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">
            ¿Buscas algún producto?
          </h2>
        </div>

        <p className="text-slate-600 mb-6 max-w-2xl">
          Cuéntanos qué producto de limpieza o marca te gustaría encontrar en la
          tienda. Tu sugerencia nos llega directo para considerar traerlo en el
          próximo pedido.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
          <div>
            <label
              htmlFor="sug-name"
              className="block text-xs font-semibold text-slate-600 mb-1.5"
            >
              Tu nombre (opcional)
            </label>
            <input
              id="sug-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej: Scarlett"
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label
              htmlFor="sug-text"
              className="block text-xs font-semibold text-slate-600 mb-1.5"
            >
              ¿Qué producto te gustaría que trajéramos?
            </label>
            <textarea
              id="sug-text"
              rows={3}
              required
              value={suggestion}
              onChange={(e) => setSuggestion(e.target.value)}
              placeholder="Ej: Cloro en gel 2L, suavizante Downy, bolsas compostables..."
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 resize-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Enviar sugerencia por WhatsApp
            </button>

            {sent && (
              <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" />
                Abriendo WhatsApp...
              </span>
            )}
          </div>
        </form>
      </section>

      {/* Sección Contacto */}
      <section
        id="contacto"
        className="scroll-mt-24 bg-white/85 backdrop-blur-md border border-white/80 rounded-3xl shadow-md p-6 sm:p-8"
      >
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
            <Phone className="w-5 h-5" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Contacto</h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 text-sm">
          <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-100 flex items-start gap-3">
            <Phone className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-slate-800">WhatsApp</p>
              <a
  href={`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hola! Quisiera hacer una consulta.'
  )}`}
  target="_blank"
  rel="noopener noreferrer"
  className="text-sky-600 hover:underline font-medium"
>
  +{STORE_CONFIG.whatsappNumber}
</a>

            </div>
          </div>

          <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-100 flex items-start gap-3">
  <Clock className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
  <div>
    <p className="font-semibold text-slate-800">Horario</p>
    <p className="text-slate-600">09:00 a 21:00 hrs</p>
  </div>
</div>



          <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-100 flex items-start gap-3">
  <MapPin className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
  <div>
    <p className="font-semibold text-slate-800">Entregas y Retiro</p>
    <p className="text-slate-600">
      Despacho a domicilio o retiro en nuestra dirección (se coordina por WhatsApp).
    </p>
  </div>
</div>

        </div>
      </section>
    </div>
  );
}
