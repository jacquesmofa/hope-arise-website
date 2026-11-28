/** Signature: a sun rising over the horizon, with slow-turning rays (decorative). */
export default function Sun({ className = '', size = 520 }: { className?: string; size?: number }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute ${className}`} style={{ width: size, height: size / 2 }}>
      <svg viewBox="0 0 200 200" className="rays absolute left-1/2" style={{ transformOrigin: '50% 50%', width: size, height: size, top: -size / 2 }}>
        {Array.from({ length: 24 }).map((_, i) => (
          <line key={i} x1="100" y1="100" x2="100" y2="4" stroke="#F2B544" strokeWidth="1.2" strokeLinecap="round" opacity=".5" transform={`rotate(${i * 15} 100 100)`} strokeDasharray="2 8" />
        ))}
      </svg>
      <div className="sun absolute bottom-0 left-1/2 h-full w-full rounded-t-full bg-gradient-to-b from-sun via-[#F0A04B] to-clay-soft" />
    </div>
  );
}
