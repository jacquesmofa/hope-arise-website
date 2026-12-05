import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import gallery from '../content/gallery.json';
import page from '../content/pages/gallery.json';
import site from '../content/site.json';
import PageHero from '../components/PageHero';
import Img from '../components/Img';
import Lightbox from '../components/Lightbox';
import NotFound from './NotFound';
import { usePageSeo } from '../lib/seo';

function Album({ slug }: { slug: string }) {
  const album = gallery.albums.find((a) => a.slug === slug);
  const [open, setOpen] = useState<number | null>(null);
  usePageSeo(album ? { title: `${album.title} | ${site.short} Gallery`, description: album.description } : undefined);
  if (!album) return <NotFound />;
  return (
    <>
      <PageHero kicker={page.hero.kicker} title={album.title} text={album.description} />
      <section className="bg-linen pb-20">
        <div className="wrap">
          <Link to="/gallery" className="btn-soft">← {page.back}</Link>
          <ul className="mt-10 columns-2 gap-4 md:columns-3 [&>li]:mb-4">
            {album.photos.map((p, i) => (
              <li key={p.src} className="break-inside-avoid" data-reveal data-reveal-delay={String((i % 3) + 1)}>
                <button type="button" onClick={() => setOpen(i)} aria-label={`Open photo: ${p.alt}`} className={`soft-zoom block w-full overflow-hidden bg-clay-pale ${i % 4 === 0 ? 'arch' : 'rounded-[1.75rem]'}`}>
                  <Img src={p.src} alt={p.alt} width={800} sizes="(min-width: 768px) 33vw, 50vw" className="w-full" />
                </button>
              </li>
            ))}
          </ul>
          {gallery.note && <p className="mt-6 text-xs text-bark">{gallery.note}</p>}
        </div>
      </section>
      {open !== null && <Lightbox photos={album.photos} index={open} onClose={() => setOpen(null)} className="bg-dusk/95" buttonClass="rounded-full bg-white/10 text-white hover:bg-sun hover:text-dusk" />}
    </>
  );
}

export default function Gallery() {
  const { slug } = useParams();
  if (slug) return <Album slug={slug} />;
  return (
    <>
      <PageHero {...page.hero} />
      <section className="bg-linen pb-24">
        <div className="wrap grid gap-10 md:grid-cols-3">
          {gallery.albums.map((a, i) => (
            <Link key={a.slug} to={`/gallery/${a.slug}`} data-reveal data-reveal-delay={String(i + 1)} className={`group block text-center ${i === 1 ? 'md:mt-16' : ''}`}>
              <div className="soft-zoom arch aspect-[3/4] border-[6px] border-white bg-clay-pale shadow-[0_30px_60px_-40px_rgba(43,32,52,.6)]">
                <Img src={a.photos[0]?.src} alt={a.photos[0]?.alt || a.title} width={700} ratio={1.33} sizes="(min-width: 768px) 30vw, 90vw" className="h-full w-full object-cover" />
              </div>
              <h2 className="mt-6 text-3xl transition-colors group-hover:text-clay">{a.title}</h2>
              <p className="mt-1 text-bark">{a.description}</p>
              <p className="kicker mt-3">{a.photos.length} {page.photosLabel}</p>
            </Link>
          ))}
        </div>
        {gallery.note && <p className="wrap mt-10 text-center text-xs text-bark">{gallery.note}</p>}
      </section>
    </>
  );
}
