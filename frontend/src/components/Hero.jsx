import { Link } from "react-router-dom";
import {
  Ambulance,
  ArrowRight,
  BadgeCheck,
  Briefcase,
  CalendarCheck,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { site } from "../data/site";

const trustItems = [
  { icon: ShieldCheck, title: "SHA & insurance", text: "Claims help at the counter" },
  { icon: HeartHandshake, title: "Walk-ins welcome", text: "Mon – Sat, 8:00 AM – 6:00 PM" },
  { icon: Ambulance, title: "24/7 emergency", text: "Ambulance & urgent care" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 via-white to-white">
      <div className="pointer-events-none absolute -right-32 -top-24 h-[28rem] w-[28rem] rounded-full bg-secondary-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-primary-200/40 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />

      <div className="container-page relative grid items-center gap-14 pb-20 pt-12 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-24 lg:pt-20">
        {/* Copy */}
        <div className="animate-fade-up">
          <Link
            to="/consultancy"
            className="eyebrow transition hover:border-secondary-300 hover:bg-secondary-50"
          >
            <Sparkles className="h-3.5 w-3.5 text-secondary-700" />
            Now open · Specialist Consultancy
            <ArrowRight className="hidden h-3.5 w-3.5 sm:block" />
          </Link>

          <h1 className="mt-6 max-w-2xl font-display text-[2.3rem] font-extrabold leading-[1.04] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.6rem]">
            Quality healthcare,
            <br className="hidden sm:block" />{" "}
            <span className="relative whitespace-nowrap text-primary-900">
              closer to home.
              <svg
                aria-hidden="true"
                viewBox="0 0 300 12"
                className="absolute -bottom-2 left-0 h-3 w-full text-secondary-300"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 9c60-6 130-8 296-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            From everyday consultations to specialist opinions, GoodHope
            Hospital cares for families across Busia County — with clear prices,
            honest advice and a team that knows your name.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link to="/book" className="btn-primary">
              <CalendarCheck className="h-4 w-4" />
              Book an appointment
            </Link>
            <Link to="/services" className="btn-secondary">
              Explore our services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <p className="mt-4 text-sm text-slate-500">
            Prefer to talk?{" "}
            <a
              href={site.phoneHref}
              className="font-semibold text-primary-800 hover:text-primary-900"
            >
              Call {site.phoneDisplay}
            </a>
          </p>

          <dl className="mt-10 grid gap-5 border-t border-slate-200/80 pt-7 sm:grid-cols-3">
            {trustItems.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-primary-800 shadow-sm ring-1 ring-slate-200/80">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <dt className="text-sm font-semibold text-slate-900">{title}</dt>
                  <dd className="mt-0.5 text-xs leading-snug text-slate-500">
                    {text}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        {/* Image collage */}
        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="relative overflow-hidden rounded-[2rem] border-[6px] border-white bg-slate-200 shadow-glow">
            <img
              src="/assets/images/patients.jpg"
              alt="A GoodHope Hospital nurse caring for a patient"
              className="h-[360px] w-full object-cover sm:h-[460px] lg:h-[520px]"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-950/5 to-transparent" />

            <div className="absolute inset-x-5 bottom-5 flex justify-end">
              <div className="flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-slate-900 shadow-sm">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                4.8{" "}
                <span className="font-medium text-slate-500">
                  patient rating
                </span>
              </div>
            </div>
          </div>

          {/* Inset photo */}
          <div className="absolute -bottom-8 -left-4 hidden w-44 overflow-hidden rounded-2xl border-4 border-white shadow-card sm:block lg:-left-8">
            <img
              src="/assets/images/doctors.jpg"
              alt="GoodHope Hospital clinicians reviewing a patient file"
              className="h-32 w-full object-cover"
              loading="lazy"
            />
          </div>

          {/* Floating consultancy card */}
          <div className="absolute -right-3 top-6 w-56 rounded-2xl border border-slate-100 bg-white/95 p-4 shadow-card backdrop-blur sm:-right-6 lg:-right-8">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary-50 text-secondary-700 ring-1 ring-inset ring-secondary-100">
                <Briefcase className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-secondary-700">
                  New branch
                </p>
                <p className="text-sm font-semibold text-slate-900">
                  Specialist clinics
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Visiting consultants in Busia — no trip to Kisumu required.
            </p>
            <Link
              to="/consultancy"
              className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary-800 hover:text-primary-900"
            >
              See the clinic
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Floating accreditation chip */}
          <div className="absolute -top-4 left-6 flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-card ring-1 ring-slate-100">
            <BadgeCheck className="h-4 w-4 text-highlight" />
            Registered Kenyan facility
          </div>
        </div>
      </div>
    </section>
  );
}

