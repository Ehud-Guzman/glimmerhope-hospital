import { Link } from "react-router-dom";
import { ArrowLeft, Compass, PhoneCall } from "lucide-react";
import { site } from "../data/site";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-primary-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-secondary-100/70 blur-3xl" />
      <div className="container-page relative flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <span className="eyebrow">
          <Compass className="h-3.5 w-3.5" />
          Page not found
        </span>
        <p className="mt-8 font-display text-7xl font-extrabold tracking-tight text-primary-900 sm:text-8xl">
          404
        </p>
        <h1 className="mt-4 font-display text-2xl font-bold text-slate-950 sm:text-3xl">
          This page has moved or never existed
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
          Let&apos;s get you back on track. You can return home, browse our
          services, or call the hospital directly.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/" className="btn-primary">
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <Link to="/services" className="btn-secondary">
            Browse services
          </Link>
          <a href={site.phoneHref} className="btn-secondary">
            <PhoneCall className="h-4 w-4" />
            {site.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
