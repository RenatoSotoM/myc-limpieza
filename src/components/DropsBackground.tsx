const DROPS = [
  // Costado izquierdo
  { left: '3%', size: 22, duration: 14, delay: -2 },
  { left: '7%', size: 34, duration: 18, delay: -9 },
  { left: '11%', size: 16, duration: 12, delay: -5 },
  { left: '15%', size: 28, duration: 16, delay: -12 },
  { left: '18%', size: 20, duration: 14, delay: -7 },

  // Centro
  { left: '28%', size: 24, duration: 16, delay: -3 },
  { left: '39%', size: 18, duration: 13, delay: -8 },
  { left: '50%', size: 30, duration: 19, delay: -13 },
  { left: '61%', size: 20, duration: 14, delay: -5 },
  { left: '72%', size: 28, duration: 17, delay: -10 },
  { left: '78%', size: 16, duration: 12, delay: -4 },

  // Costado derecho
  { left: '83%', size: 24, duration: 15, delay: -2 },
  { left: '87%', size: 36, duration: 19, delay: -11 },
  { left: '91%', size: 18, duration: 12, delay: -6 },
  { left: '95%', size: 30, duration: 17, delay: -14 },
  { left: '98%', size: 22, duration: 14, delay: -8 },
];

export function DropsBackground() {
  return (
    <div
      className="fixed inset-0 z-[1] overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <style>{`
        @keyframes myc-float-up {
          0% {
            transform: translateY(10vh) scale(0.85);
            opacity: 0;
          }
          10% {
            opacity: 0.9;
          }
          90% {
            opacity: 0.9;
          }
          100% {
            transform: translateY(-110vh) scale(1.1);
            opacity: 0;
          }
        }
      `}</style>

      {DROPS.map((drop, i) => (
        <span
          key={i}
          className="absolute bottom-0 rounded-full"
          style={{
            left: drop.left,
            width: `${drop.size}px`,
            height: `${drop.size}px`,
            background:
              'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.65) 0%, rgba(56,189,248,0.3) 45%, rgba(56,189,248,0) 75%)',
            willChange: 'transform, opacity',
            animation: `myc-float-up ${drop.duration}s linear ${drop.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
