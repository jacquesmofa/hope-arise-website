import { Link } from 'react-router-dom';
import page from '../content/pages/notfound.json';
import Sun from '../components/Sun';

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-gradient-to-b from-sun-pale to-linen pt-20">
      <Sun size={620} className="-bottom-1 left-1/2 -translate-x-1/2 opacity-60" />
      <div className="wrap relative text-center">
        <p className="kicker">404</p>
        <h1 className="mt-4 text-[clamp(2.6rem,7vw,5rem)]">{page.title}</h1>
        <p className="mx-auto mt-4 max-w-lg text-lg text-bark">{page.text}</p>
        <Link to="/" className="btn-clay mt-8">{page.home}</Link>
      </div>
    </section>
  );
}
