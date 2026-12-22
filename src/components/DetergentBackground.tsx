import { useEffect, useState } from 'react';

const clamp = (val: number, min: number, max: number) =>
  Math.min(Math.max(val, min), max);

export function DetergentBackground() {
  const [p, setP] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      const current = window.scrollY;
      setP(total > 0 ? clamp(current / total, 0, 1) : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isDone = p >= 0.98;

  // Rotación del tambor ligada al scroll (3 vueltas completas)
  const spinAngle = p * 1080;
  // Nivel de agua: sube hasta el 95% y se drena cuando termina el lavado
  const waterLevel = isDone ? 0 : 25 + p * 47;

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-gradient-to-b from-slate-50 via-sky-50/70 to-cyan-100/50">
      {/* Lavadora fija al costado derecho */}
      <div className="hidden lg:flex fixed right-8 top-1/2 -translate-y-1/2 flex-col items-center">
        <div className="bg-white/75 backdrop-blur-md border border-white/90 rounded-3xl shadow-lg p-4 flex items-center justify-center overflow-visible">
          <svg
            viewBox="0 0 280 260"
            className="w-52 xl:w-56 h-auto overflow-visible"
            aria-hidden="true"
          >
            {/* Sombra base */}
            <ellipse
              cx="110"
              cy="248"
              rx="82"
              ry="8"
              fill="#0284c7"
              opacity="0.14"
            />

            {/* Gabinete de la lavadora */}
            <rect
              x="16"
              y="14"
              width="188"
              height="226"
              rx="20"
              fill="#ffffff"
              stroke="#cbd5e1"
              strokeWidth="4"
            />

            {/* Panel superior */}
            <rect x="20" y="18" width="180" height="46" rx="16" fill="#f1f5f9" />
            {/* Cajón de detergente */}
            <rect
              x="34"
              y="29"
              width="52"
              height="22"
              rx="6"
              fill="#e0f2fe"
              stroke="#94a3b8"
              strokeWidth="2"
            />
            <line
              x1="48"
              y1="40"
              x2="72"
              y2="40"
              stroke="#0284c7"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Perilla principal */}
            <circle
              cx="114"
              cy="41"
              r="12"
              fill="#0ea5e9"
              stroke="#0369a1"
              strokeWidth="2"
            />
            <line
              x1="114"
              y1="41"
              x2="114"
              y2="32"
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Indicadores / luces */}
            <circle cx="150" cy="41" r="4" fill="#94a3b8" />
            <circle cx="166" cy="41" r="4" fill="#94a3b8" />
            <circle
              cx="182"
              cy="41"
              r="5"
              fill={p > 0.05 ? '#10b981' : '#cbd5e1'}
            />

            {/* Hueco oscuro / marco interior de la puerta */}
            <circle
              cx="110"
              cy="148"
              r="72"
              fill="#cbd5e1"
              stroke="#94a3b8"
              strokeWidth="4"
            />

            {/* Interior del tambor */}
            <clipPath id="washerDrumClip">
              <circle cx="110" cy="148" r="58" />
            </clipPath>

            <g clipPath="url(#washerDrumClip)">
              {/* Fondo del tambor */}
              <circle
                cx="110"
                cy="148"
                r="58"
                fill={isDone ? '#e2e8f0' : '#f8fafc'}
                style={{ transition: 'fill 400ms ease' }}
              />

              {/* Ropa y aspas (se ocultan al pasar al canasto) */}
              <g
                transform={`rotate(${spinAngle} 110 148)`}
                style={{
                  opacity: isDone ? 0.15 : 1,
                  transition: 'transform 80ms linear, opacity 400ms ease',
                }}
              >
                <line
                  x1="110"
                  y1="90"
                  x2="110"
                  y2="206"
                  stroke="#cbd5e1"
                  strokeWidth="6"
                />
                <line
                  x1="52"
                  y1="148"
                  x2="168"
                  y2="148"
                  stroke="#cbd5e1"
                  strokeWidth="6"
                />

                {!isDone && (
                  <>
                    <path
                      d="M78 122 Q98 106 116 124 Q102 146 78 138 Z"
                      fill="#0ea5e9"
                      opacity="0.85"
                    />
                    <path
                      d="M114 146 Q142 134 148 164 Q124 182 108 162 Z"
                      fill="#38bdf8"
                      opacity="0.9"
                    />
                    <path
                      d="M66 154 Q88 144 96 172 Q78 188 64 172 Z"
                      fill="#f43f5e"
                      opacity="0.7"
                    />
                    <path
                      d="M96 102 Q122 92 134 114 Q114 128 96 118 Z"
                      fill="#fde047"
                      opacity="0.8"
                    />
                  </>
                )}
              </g>

              {/* Agua con detergente */}
              <rect
                x="50"
                y={206 - (waterLevel / 100) * 116}
                width="120"
                height={(waterLevel / 100) * 116}
                fill="#0ea5e9"
                fillOpacity="0.45"
                style={{ transition: 'y 300ms ease, height 300ms ease' }}
              />

              {/* Burbujas / espuma */}
              {!isDone && (
                <g
                  transform={`rotate(${-spinAngle * 0.5} 110 148)`}
                  style={{ transition: 'transform 120ms linear' }}
                >
                  <circle cx="84" cy="134" r="6" fill="#ffffff" opacity="0.85" />
                  <circle cx="132" cy="126" r="8" fill="#ffffff" opacity="0.8" />
                  <circle cx="122" cy="172" r="5" fill="#ffffff" opacity="0.9" />
                  <circle cx="88" cy="168" r="7" fill="#ffffff" opacity="0.8" />
                  <circle cx="110" cy="118" r="4" fill="#ffffff" opacity="0.85" />
                </g>
              )}
            </g>

            {/* --- PUERTA REDONDA QUE SE ABRE HACIA LA DERECHA --- */}
            <g
              style={{
                transformOrigin: '182px 148px',
                transform: isDone
                  ? 'translateX(4px) scaleX(0.42)'
                  : 'translateX(0px) scaleX(1)',
                transition: 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* Aro exterior de la puerta */}
              <circle
                cx="110"
                cy="148"
                r="66"
                fill="none"
                stroke="#94a3b8"
                strokeWidth="12"
              />
              {/* Vidrio semitransparente */}
              <circle
                cx="110"
                cy="148"
                r="58"
                fill="#e0f2fe"
                fillOpacity={isDone ? '0.45' : '0.18'}
                stroke="#64748b"
                strokeWidth="3.5"
              />
              {/* Reflejo en el vidrio */}
              <path
                d="M72 120 A46 46 0 0 1 118 102"
                fill="none"
                stroke="#ffffff"
                strokeWidth="5"
                strokeLinecap="round"
                opacity="0.7"
              />
              {/* Manilla */}
              <rect x="46" y="138" width="8" height="20" rx="4" fill="#64748b" />
            </g>

            {/* --- CANASTO CON LA ROPA LIMPIA (aparece al llegar a 100%) --- */}
            <g
              style={{
                opacity: isDone ? 1 : 0,
                transform: isDone
                  ? 'translate(132px, 168px) scale(1)'
                  : 'translate(115px, 190px) scale(0.8)',
                transition:
                  'opacity 500ms ease 250ms, transform 550ms cubic-bezier(0.22, 1, 0.36, 1) 250ms',
              }}
            >
              {/* Sombra del canasto */}
              <ellipse
                cx="64"
                cy="78"
                rx="54"
                ry="8"
                fill="#0284c7"
                opacity="0.16"
              />

              {/* Ropa limpia apilada arriba del canasto */}
              <path
                d="M16 28 Q32 4 56 18 Q48 36 20 34 Z"
                fill="#f43f5e"
                opacity="0.9"
              />
              <path
                d="M44 20 Q68 -2 92 18 Q76 38 48 34 Z"
                fill="#38bdf8"
              />
              <path
                d="M76 24 Q98 6 112 28 Q96 40 74 36 Z"
                fill="#fde047"
              />
              <path
                d="M28 28 Q54 14 78 28 Q64 42 32 38 Z"
                fill="#0ea5e9"
              />

              {/* Cuerpo del canasto */}
              <path
                d="M6 26 L122 26 L108 76 L20 76 Z"
                fill="#bae6fd"
                stroke="#0284c7"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              {/* Borde superior */}
              <rect
                x="2"
                y="22"
                width="124"
                height="9"
                rx="4.5"
                fill="#e0f2fe"
                stroke="#0284c7"
                strokeWidth="2.5"
              />
              {/* Ranuras del canasto */}
              <line x1="30" y1="39" x2="36" y2="66" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
              <line x1="50" y1="39" x2="53" y2="66" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
              <line x1="70" y1="39" x2="68" y2="66" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
              <line x1="90" y1="39" x2="84" y2="66" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
