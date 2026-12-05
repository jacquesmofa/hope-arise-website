import { Link } from 'react-router-dom';
import footer from '../content/layout/footer.json';
import nav from '../content/layout/nav.json';
import site from '../content/site.json';
import { contact, mailHref, mapHref, socials, telHref } from '../lib/contact';
import { Mark } from './Header';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-dusk text-linen">
      <div aria-hidden="true" className="absolute -top-40 left-1/2 h-80 w-[46rem] -translate-x-1/2 rounded-b-full bg-gradient-to-b from-clay/40 to-transparent blur-2xl" />
      <div className="wrap relative py-16">
        <p className="max-w-3xl font-serif text-[clamp(2rem,4.5vw,3.4rem)] italic leading-tight text-sun">{footer.line}</p>
        <div className="mt-12 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3"><Mark className="h-11 w-11" /><span className="font-serif text-2xl">{site.name}</span></div>
            <p className="mt-5 max-w-sm text-linen/70">{footer.blurb}</p>
            {socials.length > 0 && (
              <ul className="mt-6 flex gap-2">
                {socials.map((s) => (
                  <li key={s.label}><a href={s.url} target="_blank" rel="noreferrer" aria-label={s.label} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-lg hover:bg-sun hover:text-dusk"><i className={s.icon} aria-hidden="true" /></a></li>
                ))}
              </ul>
            )}
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="kicker !text-sun/80">{footer.exploreLabel}</p>
            <ul className="mt-4 space-y-2">
              {[...nav.items, nav.help, nav.cta, { label: 'Privacy', to: '/privacy' }].map((i) => (
                <li key={i.to}><Link to={i.to} className="text-linen/80 hover:text-sun">{i.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-4">
            <p className="kicker !text-sun/80">{footer.contactLabel}</p>
            <ul className="mt-4 space-y-3 text-linen/80">
              {contact.phone && <li><a href={telHref(contact.phone)} className="hover:text-sun">{contact.phone}</a></li>}
              {contact.email && <li><a href={mailHref(contact.email)} className="break-all hover:text-sun">{contact.email}</a></li>}
              {contact.address && <li><a href={mapHref()} target="_blank" rel="noreferrer" className="hover:text-sun">{contact.address}</a></li>}
              <li className="rounded-2xl bg-white/5 p-4 text-linen">{footer.helpLine}</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-5 text-xs text-linen/50 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}</p>
          {footer.note && <p>{footer.note}</p>}
        </div>
      </div>
    </footer>
  );
}
