import page from '../content/pages/involved.json';
import site from '../content/site.json';
import PageHero from '../components/PageHero';
import ContactForm from '../components/ContactForm';
import Sun from '../components/Sun';
import { contact, mailHref, telHref } from '../lib/contact';

export default function Involved() {
  const d = site.donate;
  return (
    <>
      <PageHero {...page.hero} />
      <section className="bg-linen pb-24">
        <div className="wrap grid gap-5 md:grid-cols-2">
          {page.ways.map((w, i) => (
            <article key={w.title} data-reveal data-reveal-delay={String((i % 2) + 1)} className="group flex gap-6 rounded-[2rem] bg-white p-8 shadow-[0_20px_50px_-35px_rgba(43,32,52,.5)] transition-transform hover:-translate-y-1">
              <span className="flex h-20 w-16 shrink-0 items-end justify-center rounded-t-full bg-sun-pale pb-3 text-3xl text-clay transition-colors group-hover:bg-clay group-hover:text-white"><i className={w.icon} aria-hidden="true" /></span>
              <div>
                <h2 className="text-3xl">{w.title}</h2>
                <p className="mt-2 text-bark">{w.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="donate" className="relative scroll-mt-24 overflow-hidden bg-clay py-20 text-white">
        <Sun size={520} className="-bottom-1 right-[-6rem] opacity-30" />
        <div className="wrap relative grid gap-6 md:grid-cols-12 md:items-center" data-reveal>
          <h2 className="text-[clamp(2.4rem,5vw,3.8rem)] text-white md:col-span-5">{d.heading}</h2>
          <div className="md:col-span-7">
            <p className="text-lg text-white/90">{d.text}</p>
            {d.link ? (
              <a href={d.link} target="_blank" rel="noreferrer" className="btn-sun mt-6">{d.linkLabel} <i className="ri-arrow-right-line" aria-hidden="true" /></a>
            ) : (
              <p className="mt-5 rounded-2xl bg-white/10 p-5">
                {d.fallback}{' '}
                {contact.phone && <a className="underline" href={telHref(contact.phone)}>{contact.phone}</a>}
                {contact.email && <> {contact.phone && '· '}<a className="underline" href={mailHref(contact.email)}>{contact.email}</a></>}
              </p>
            )}
          </div>
        </div>
      </section>
      <section className="bg-linen py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <h2 className="text-[clamp(2.4rem,5vw,3.6rem)]">{page.form.heading}</h2>
            <p className="mt-4 text-lg text-bark">{page.form.text}</p>
          </div>
          <div className="lg:col-span-8" data-reveal data-reveal-delay="1">
            <div className="rounded-[2rem] bg-white p-6 md:p-10"><ContactForm subject="Get involved" choices={page.form.interests} choiceLabel={page.form.interestLabel} labels={page.form} /></div>
          </div>
        </div>
      </section>
    </>
  );
}
