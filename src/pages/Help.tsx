import { Link } from 'react-router-dom';
import page from '../content/pages/help.json';
import PageHero from '../components/PageHero';

export default function Help() {
  return (
    <>
      <PageHero {...page.hero} />
      <section className="bg-linen py-20">
        <div className="wrap">
          <ul className="grid gap-4 md:grid-cols-2">
            {page.lines.map((l, i) => (
              <li key={l.number} data-reveal data-reveal-delay={String((i % 2) + 1)}>
                <a href={l.href} className={`group flex h-full flex-col rounded-[2rem] p-8 transition-transform hover:-translate-y-1 ${i === 0 ? 'bg-dusk text-linen' : 'bg-white shadow-[0_20px_50px_-35px_rgba(43,32,52,.5)]'}`}>
                  <span className={`font-serif text-[clamp(2.6rem,6vw,4rem)] ${i === 0 ? 'text-sun' : 'text-clay'}`}>{l.number}</span>
                  <span className="mt-2 text-2xl font-semibold">{l.title}</span>
                  <span className={`mt-3 ${i === 0 ? 'text-linen/75' : 'text-bark'}`}>{l.text}</span>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold"><i className="ri-phone-fill" aria-hidden="true" />{l.number}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-sun-pale p-8 md:flex-row md:items-center" data-reveal>
            <div>
              <h2 className="text-3xl">{page.food.heading}</h2>
              <p className="mt-2 text-lg">{page.food.text}</p>
            </div>
            <Link to={page.food.cta.to} className="btn-clay">{page.food.cta.label} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
          </div>
          <p className="mt-8 text-sm text-bark">{page.note}</p>
        </div>
      </section>
    </>
  );
}
