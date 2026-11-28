import page from '../content/pages/food.json';
import PageHero from '../components/PageHero';
import Kicker from '../components/Kicker';
import Img from '../components/Img';
import { contact, mailHref, telHref } from '../lib/contact';

export default function Food() {
  const f = page;
  return (
    <>
      <PageHero {...f.hero} />
      <section className="bg-linen pb-24">
        <div className="wrap">
          <Kicker>{f.receive.heading}</Kicker>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {f.receive.items.map((r, i) => (
              <li key={r.title} data-reveal data-reveal-delay={String((i % 3) + 1)} className="rounded-[2rem] bg-white p-7 shadow-[0_20px_50px_-35px_rgba(43,32,52,.5)]">
                <span className="flex h-14 w-12 items-end justify-center rounded-t-full bg-sun-pale pb-2 text-2xl text-clay"><i className={r.icon} aria-hidden="true" /></span>
                <h3 className="mt-5 text-2xl">{r.title}</h3>
                <p className="mt-2 text-bark">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-dusk py-24 text-linen">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <h2 className="text-[clamp(2.4rem,5vw,3.6rem)] text-linen">{f.visit.heading}</h2>
            <p className="mt-5 rounded-2xl bg-white/5 p-5 text-linen/80">{f.visit.note}</p>
            {(contact.phone || contact.email) && (
              <div className="mt-6 flex flex-col gap-2">
                {contact.phone && <a className="btn-sun self-start" href={telHref(contact.phone)}><i className="ri-phone-fill" aria-hidden="true" />{contact.phone}</a>}
                {contact.email && <a className="link !text-sun" href={mailHref(contact.email)}>{contact.email}</a>}
              </div>
            )}
          </div>
          <ol className="relative space-y-10 border-l border-white/15 pl-10 lg:col-span-7 lg:col-start-6">
            {f.visit.steps.map((s, i) => (
              <li key={s.title} data-reveal data-reveal-delay={String(i + 1)} className="relative">
                <span className="absolute -left-[3.55rem] top-0 flex h-9 w-9 items-center justify-center rounded-full bg-sun font-serif text-lg text-dusk">{i + 1}</span>
                <h3 className="text-3xl text-linen">{s.title}</h3>
                <p className="mt-2 text-linen/75">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-linen py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <div className="arch mx-auto aspect-[4/5] w-full max-w-md bg-clay-pale" data-reveal>
            <Img src={f.seniors.image} alt={f.seniors.imageAlt} width={800} ratio={1.25} sizes="(min-width: 1024px) 40vw, 90vw" className="h-full w-full object-cover" />
          </div>
          <div data-reveal data-reveal-delay="1">
            <h2 className="text-[clamp(2.4rem,5vw,3.8rem)]">{f.seniors.heading}</h2>
            <p className="mt-5 text-lg text-bark">{f.seniors.text}</p>
            <div className="mt-12 rounded-[2rem] bg-sun-pale p-8">
              <h2 className="text-3xl">{f.donate.heading}</h2>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {f.donate.items.map((d) => <li key={d} className="flex gap-2"><i className="ri-heart-3-fill mt-0.5 text-clay" aria-hidden="true" />{d}</li>)}
              </ul>
              <p className="mt-5 text-bark">{f.donate.text}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-linen pb-24">
        <div className="wrap grid grid-cols-3 items-end gap-4">
          {f.photos.map((p, i) => (
            <div key={p.src} className={`arch bg-clay-pale ${i === 1 ? 'aspect-[3/5]' : 'aspect-[3/4]'}`} data-reveal data-reveal-delay={String(i + 1)}>
              <Img src={p.src} alt={p.alt} width={600} sizes="33vw" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
