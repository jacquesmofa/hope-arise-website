import { Link } from 'react-router-dom';
import page from '../content/pages/services.json';
import PageHero from '../components/PageHero';
import Img from '../components/Img';

export default function Services() {
  return (
    <>
      <PageHero {...page.hero} />
      <section className="bg-linen pb-24">
        <div className="wrap grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {page.items.map((it, i) => (
            <article key={it.id} id={it.id} className={`scroll-mt-28 ${i % 3 === 1 ? 'lg:mt-16' : ''}`} data-reveal data-reveal-delay={String((i % 3) + 1)}>
              <div className="soft-zoom arch aspect-[4/5] bg-clay-pale">
                <Img src={it.image} alt={it.imageAlt} width={700} ratio={1.25} sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 90vw" className="h-full w-full object-cover" />
              </div>
              <span className="-mt-7 relative mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-linen bg-clay text-2xl text-white"><i className={it.icon} aria-hidden="true" /></span>
              <h2 className="mt-4 text-center text-3xl">{it.title}</h2>
              <p className="mt-3 text-center text-bark">{it.text}</p>
              {it.link && <p className="mt-4 text-center"><Link to={it.link} className="link">{it.title} →</Link></p>}
            </article>
          ))}
        </div>
        <p className="wrap mt-16 text-center font-serif text-xl italic text-bark" data-reveal>{page.note}</p>
      </section>
    </>
  );
}
