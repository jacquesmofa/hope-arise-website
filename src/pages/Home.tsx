import { Link } from 'react-router-dom';
import home from '../content/pages/home.json';
import services from '../content/pages/services.json';
import gallery from '../content/gallery.json';
import Img from '../components/Img';
import Kicker from '../components/Kicker';
import Sun from '../components/Sun';

function Hero() {
  const h = home.hero;
  const second = gallery.albums[1]?.photos[0];
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sun-pale via-linen to-linen pt-20">
      <div className="wrap relative grid items-center gap-12 pb-16 pt-8 lg:grid-cols-12 lg:pb-24">
        <div className="lg:col-span-6">
          <Kicker className="rise">{h.kicker}</Kicker>
          <h1 className="rise rise-2 mt-6 text-[clamp(3rem,7vw,5.8rem)]">
            {h.title} <em>{h.titleAccent}</em>
          </h1>
          <p className="rise rise-3 mt-7 max-w-lg text-lg leading-relaxed text-bark">{h.text}</p>
          <div className="rise rise-4 mt-9 flex flex-wrap gap-3">
            <Link to={h.primary.to} className="btn-clay">{h.primary.label} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
            <Link to={h.secondary.to} className="btn-soft">{h.secondary.label}</Link>
          </div>
        </div>
        <div className="relative h-[460px] sm:h-[560px] lg:col-span-6">
          <Sun size={560} className="bottom-24 left-1/2 -translate-x-1/2 sm:left-[38%]" />
          <div className="rise rise-2 arch absolute bottom-0 left-1/2 aspect-[3/4] h-[92%] -translate-x-1/2 sm:-translate-x-[62%] border-[8px] border-linen bg-clay-pale shadow-[0_40px_80px_-40px_rgba(43,32,52,.6)]">
            <Img src={h.image} alt={h.imageAlt} priority width={900} ratio={1.33} sizes="(min-width: 1024px) 34vw, 80vw" className="h-full w-full object-cover" />
          </div>
          {second && (
            <div className="rise rise-4 arch-sm absolute bottom-6 right-0 hidden aspect-[3/4] h-[48%] border-[6px] border-linen bg-clay-pale shadow-xl sm:block">
              <Img src={second.src} alt={second.alt} width={500} ratio={1.33} sizes="20vw" className="h-full w-full object-cover" />
            </div>
          )}
        </div>
      </div>
      <div aria-hidden="true" className="h-px bg-gradient-to-r from-transparent via-clay/40 to-transparent" />
    </section>
  );
}

function Promise() {
  const p = home.promise;
  return (
    <section className="bg-linen py-16">
      <div className="wrap">
        <h2 className="sr-only">{p.heading}</h2>
        <ul className="grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-hairline">
          {p.items.map((it, i) => (
            <li key={it.title} data-reveal data-reveal-delay={String(i + 1)} className="md:px-10 md:first:pl-0">
              <p className="font-serif text-4xl italic text-clay">{it.title}</p>
              <p className="mt-2 text-bark">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Food() {
  const f = home.food;
  return (
    <section className="relative overflow-hidden bg-dusk py-24 text-linen">
      <div aria-hidden="true" className="absolute -right-40 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full bg-clay/25 blur-3xl" />
      <div className="wrap relative grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5" data-reveal>
          <div className="arch relative mx-auto aspect-[4/5] max-w-md border-[6px] border-dusk-2 bg-dusk-2">
            <Img src={f.image} alt={f.imageAlt} width={900} ratio={1.25} sizes="(min-width: 1024px) 36vw, 90vw" className="h-full w-full object-cover" />
          </div>
        </div>
        <div className="lg:col-span-7" data-reveal data-reveal-delay="1">
          <Kicker light>{f.kicker}</Kicker>
          <h2 className="mt-5 text-[clamp(2.4rem,5vw,4rem)] text-linen">{f.heading}</h2>
          <p className="mt-5 max-w-xl text-lg text-linen/75">{f.text}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {f.points.map((p) => (
              <li key={p} className="flex items-start gap-3 rounded-2xl bg-white/5 p-4"><i className="ri-sun-fill mt-0.5 text-sun" aria-hidden="true" /><span>{p}</span></li>
            ))}
          </ul>
          <Link to={f.cta.to} className="btn-sun mt-9">{f.cta.label} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const s = home.services;
  return (
    <section className="bg-linen py-24">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <Kicker>{s.kicker}</Kicker>
            <h2 className="mt-5 max-w-2xl text-[clamp(2.4rem,5vw,4rem)]">{s.heading}</h2>
          </div>
          <Link to="/services" className="btn-soft">{s.link} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
        </div>
        <ul className="mt-12 grid gap-x-12 md:grid-cols-2">
          {services.items.map((it, i) => (
            <li key={it.id} data-reveal data-reveal-delay={String((i % 2) + 1)}>
              <Link to={it.link || `/services#${it.id}`} className="soft-zoom group flex items-center gap-6 border-b border-hairline py-6">
                <div className="arch-sm h-24 w-20 shrink-0 bg-clay-pale">
                  <Img src={it.image} alt="" width={240} ratio={1.2} sizes="80px" className="h-full w-full object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl transition-colors group-hover:text-clay">{it.title}</h3>
                  <p className="mt-1 text-bark">{it.text}</p>
                </div>
                <i className="ri-arrow-right-up-line text-2xl text-clay opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Quote() {
  const q = home.story;
  return (
    <section className="relative overflow-hidden bg-sun-pale py-24">
      <Sun size={700} className="-bottom-2 left-1/2 -translate-x-1/2 opacity-40" />
      <figure className="wrap relative max-w-4xl text-center" data-reveal>
        <span aria-hidden="true" className="block font-serif text-8xl leading-none text-clay">{q.quoteMark}</span>
        <blockquote className="font-serif text-[clamp(1.8rem,3.6vw,2.9rem)] italic leading-snug">{q.text}</blockquote>
        <figcaption className="kicker mt-8">{q.attribution}</figcaption>
      </figure>
    </section>
  );
}

function GalleryRow() {
  const g = home.gallery;
  const photos = gallery.albums.flatMap((a) => a.photos.map((p) => ({ ...p, album: a.slug }))).slice(0, 5);
  return (
    <section className="bg-linen py-24">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <Kicker>{g.kicker}</Kicker>
            <h2 className="mt-5 text-[clamp(2.4rem,5vw,4rem)]">{g.heading}</h2>
          </div>
          <Link to="/gallery" className="btn-soft">{g.link} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
        </div>
        <ul className="mt-12 grid grid-cols-2 items-end gap-4 md:grid-cols-5">
          {photos.map((p, i) => (
            <li key={p.src} data-reveal data-reveal-delay={String((i % 3) + 1)} className={i === 4 ? 'hidden md:block' : ''}>
              <Link to={`/gallery/${p.album}`} className={`soft-zoom arch block bg-clay-pale ${i % 2 ? 'aspect-[3/4]' : 'aspect-[3/5]'}`}>
                <Img src={p.src} alt={p.alt} width={500} sizes="(min-width: 768px) 20vw, 50vw" className="h-full w-full object-cover" />
              </Link>
            </li>
          ))}
        </ul>
        {gallery.note && <p className="mt-5 text-xs text-bark">{gallery.note}</p>}
      </div>
    </section>
  );
}

function Invite() {
  const v = home.invite;
  return (
    <section className="relative overflow-hidden bg-clay py-24 text-white">
      <Sun size={640} className="-bottom-1 left-1/2 -translate-x-1/2 opacity-30" />
      <div className="wrap relative text-center" data-reveal>
        <h2 className="mx-auto max-w-3xl text-[clamp(2.5rem,5.5vw,4.4rem)] text-white">{v.heading}</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/90">{v.text}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link to={v.primary.to} className="btn-sun">{v.primary.label} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
          <Link to={v.secondary.to} className="btn-light">{v.secondary.label}</Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Promise />
      <Food />
      <Services />
      <Quote />
      <GalleryRow />
      <Invite />
    </>
  );
}
