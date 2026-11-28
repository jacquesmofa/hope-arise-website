import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import nav from '../content/layout/nav.json';
import site from '../content/site.json';

export function Mark({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="18" fill="#2B2034" />
      <path d="M14 44a18 18 0 0 1 36 0z" fill="#F2B544" />
      <path d="M32 12v8M18 18l5 6M46 18l-5 6M10 31l7 2M54 31l-7 2" stroke="#F2B544" strokeWidth="3" strokeLinecap="round" />
      <rect x="10" y="44" width="44" height="3.5" rx="1.75" fill="#D9714D" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? 'bg-linen shadow-[0_1px_0_#E7D9C6]' : 'bg-linen/0'}`}>
        <div className="wrap flex h-20 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3" aria-label={`${site.name}, home`}>
            <Mark />
            <span className="leading-tight">
              <span className="block font-serif text-xl text-dusk">{site.short}</span>
              <span className="block text-[0.62rem] font-bold uppercase tracking-[0.22em] text-clay">{site.subline}</span>
            </span>
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {nav.items.map((i) => (
              <NavLink key={i.to} to={i.to} className="relative py-2 font-semibold text-dusk/80 transition-colors hover:text-clay aria-[current=page]:text-clay after:absolute after:inset-x-0 after:-bottom-0.5 after:mx-auto after:h-1.5 after:w-1.5 after:scale-0 after:rounded-full after:bg-clay after:transition-transform aria-[current=page]:after:scale-100">
                {i.label}
              </NavLink>
            ))}
            <Link to={nav.help.to} className="font-semibold text-clay hover:underline">{nav.help.label}</Link>
            <Link to={nav.cta.to} className="btn-clay !py-3">{nav.cta.label}</Link>
          </nav>
          <button type="button" className="flex h-11 w-11 items-center justify-center rounded-full bg-dusk text-2xl text-linen lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((v) => !v)}>
            <i className={open ? 'ri-close-line' : 'ri-menu-3-line'} aria-hidden="true" />
          </button>
        </div>
      </header>
      <div id="mobile-menu" hidden={!open} className="fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto bg-linen lg:hidden">
        <nav aria-label="Mobile" className="wrap flex flex-col py-6">
          {[{ label: 'Home', to: '/' }, ...nav.items, nav.help].map((i) => (
            <NavLink key={i.to} to={i.to} end className="border-b border-hairline py-4 font-serif text-3xl text-dusk aria-[current=page]:italic aria-[current=page]:text-clay">
              {i.label}
            </NavLink>
          ))}
          <Link to={nav.cta.to} className="btn-clay mt-8 justify-center">{nav.cta.label}</Link>
        </nav>
      </div>
    </>
  );
}
