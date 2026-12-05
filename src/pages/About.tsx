import about from '../content/pages/about.json';
import PageHero from '../components/PageHero';
import Kicker from '../components/Kicker';

export default function About() {
  const a = about;
  return (
    <>
      <PageHero {...a.hero} />
      <section className="bg-linen py-20">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal><Kicker>{a.story.heading}</Kicker></div>
          <div className="space-y-6 lg:col-span-8" data-reveal data-reveal-delay="1">
            {a.story.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? 'font-serif text-[clamp(1.5rem,2.6vw,2.1rem)] leading-snug' : 'text-lg leading-relaxed text-bark'}>{p}</p>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-dusk py-20 text-linen">
        <div className="wrap grid gap-6 md:grid-cols-2">
          {[a.mission, a.vision].map((m, i) => (
            <div key={m.label} data-reveal data-reveal-delay={String(i + 1)} className="arch-sm bg-dusk-2 px-8 pb-10 pt-16 text-center">
              <p className="kicker !text-sun">{m.label}</p>
              <p className="mt-5 font-serif text-2xl leading-snug md:text-3xl">{m.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-linen py-24">
        <div className="wrap">
          <h2 className="text-center text-[clamp(2.4rem,5vw,4rem)]" data-reveal>{a.values.heading}</h2>
          <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {a.values.items.map((v, i) => (
              <li key={v.title} data-reveal data-reveal-delay={String((i % 3) + 1)} className="text-center">
                <span className="mx-auto flex h-20 w-16 items-end justify-center rounded-t-full bg-sun-pale pb-3 text-3xl text-clay"><i className={v.icon} aria-hidden="true" /></span>
                <h3 className="mt-5 text-3xl">{v.title}</h3>
                <p className="mt-2 text-bark">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {a.team.text && (
<section className="bg-linen-2 py-16">
        <div className="wrap max-w-2xl text-center" data-reveal>
          <h2 className="text-4xl">{a.team.heading}</h2>
          {a.team.text && <p className="mt-3 text-lg text-bark">{a.team.text}</p>}
        </div>
      </section>
)}
    </>
  );
}
