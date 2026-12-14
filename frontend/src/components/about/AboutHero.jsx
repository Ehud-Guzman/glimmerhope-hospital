import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  HeartHandshake,
  MapPin,
  Sparkles,
} from "lucide-react";
import { site } from "../../data/site";

export default function AboutHero() {
  return (
    <section className="relative overflow-x-clip border-b border-slate-200/70 bg-gradient-to-b from-primary-50/80 via-white to-slate-50">
      <div className="pointer-events-none absolute -right-24 -top-20 h-80 w-80 rounded-full bg-secondary-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-primary-200/40 blur-3xl" />

      <div className="container-page relative grid items-center gap-12 py-14 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-slate-500"
          >
            <Link to="/" className="transition hover:text-primary-800">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="font-medium text-slate-700">About us</span>
          </nav>

          <span className="eyebrow mt-6">
            <Sparkles className="h-3.5 w-3.5" />
            Our story
          </span>

          <h1 className="mt-4 max-w-2xl font-display text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            A hospital built for Busia,
            <span className="block text-primary-900">
              by people who live here.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            We opened our doors as a small outpatient clinic in Busia Town. A
            decade later, we are a trusted hospital with eight services and a
            new specialist consultancy branch — still locally owned, still
            answerable to our neighbours.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/services" className="btn-primary">
              Explore our services
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="btn-secondary">
              Visit us
            </Link>
          </div>

          <p className="mt-5 flex items-center gap-2 text-xs font-medium text-slate-500">
            <MapPin className="h-4 w-4 text-primary-700" />
            {site.address.line1} · {site.address.line2}
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-[2rem] border-[6px] border-white bg-slate-200 shadow-glow">
            <img
              src="/assets/images/pediatrics/consultation.jpg"
              alt="A Stirling Hospital clinician consulting with a patient in Busia"
              className="h-72 w-full object-cover sm:h-96"
              loading="eager"
            />
          </div>

          <div className="absolute -bottom-7 left-5 right-5 grid grid-cols-3 divide-x divide-slate-100 rounded-2xl border border-slate-200 bg-white px-2 py-4 text-center shadow-card">
            {[
              { value: "2016", label: "Founded in Busia" },
              { value: "8", label: "Core services" },
              { value: "20+", label: "Team members" },
            ].map((stat) => (
              <div key={stat.label} className="px-2">
                <p className="font-display text-xl font-extrabold text-slate-950">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="absolute -top-4 right-6 flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-card ring-1 ring-slate-100">
            <HeartHandshake className="h-4 w-4 text-secondary-600" />
            Community-owned
          </div>
        </div>
      </div>
    </section>
  );
}
