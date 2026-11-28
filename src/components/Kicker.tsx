export default function Kicker({ children, light = false, className = '' }: { children: React.ReactNode; light?: boolean; className?: string }) {
  return (
    <p className={`kicker flex items-center gap-3 ${light ? '!text-sun' : ''} ${className}`}>
      <svg viewBox="0 0 24 12" className="h-3 w-6" aria-hidden="true"><path d="M2 12a10 10 0 0 1 20 0z" fill="currentColor" /></svg>
      {children}
    </p>
  );
}
