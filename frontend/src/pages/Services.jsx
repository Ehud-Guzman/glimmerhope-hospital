import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Handshake,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import PageHero from "../components/PageHero";
import CTABanner from "../components/CTABanner";
import { services } from "../data/servicesData";
import { site } from "../data/site";

const weHandle = [
  "Outpatient consultations and chronic care",
  "Maternal, newborn and child health",
  "Dental check-ups, fillings and extractions",
  "Laboratory tests, ultrasound and ECG",
  "Physiotherapy and rehabilitation",
  "Minor day procedures and wound care",
];

const weRefer = [
  "Major surgery and complex operations",
  "Intensive care and high-dependency nursing",
  "Advanced cancer treatment and radiotherapy",
  "Complex trauma and specialised imaging",
];

export default function Services() {
  return (
    <main className="bg-slate-50">
      <PageHero
        section="Our services"
        eyebrow={
          <>
            <Stethoscope className="h-3.5 w-3.5" />
            What we offer
          </>
        }
        title="Care for every stage of life, under one roof."
        description="Eight core services serving Busia Town and the wider county — designed around real family needs, clear pricing and a team that explains every step."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link to="/book" className="btn-primary">
            Book an appointment
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a href={site.phoneHref} className="btn-secondary">
            Call {site.phoneDisplay}
          </a>
        </div>
      </PageHero>

      <section className="section bg-white">
        <div className="container-page">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ slug, name, description, image, icon: Icon, highlights, badge }) => (
              <Link
                key={slug}
                to={`/services/${slug}`}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white transition duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-card"
              >
                <div className="relative h-40 overflow-hidden bg-slate-100">
                  <img
                    src={image}
                    alt={name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
                  <span className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 text-primary-800 shadow-sm">
                    <Icon className="h-4 w-4" />
                  </span>
                  {badge && (
                    <span className="absolute right-3 top-3 rounded-full bg-secondary-500 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                      {badge}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h2 className="font-display text-base font-bold leading-snug text-slate-900 group-hover:text-primary-800">
                    {name}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">
                    {description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {highlights.slice(0, 2).map((highlight) => (
                      <span
                        key={highlight}
                        className="rounded-full bg-slate-50 px-2 py-1 text-[10px] font-medium text-slate-600 ring-1 ring-inset ring-slate-200"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-primary-800">
                    Explore service
                    <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="eyebrow">
              <Handshake className="h-3.5 w-3.5" />
              Clear about our scope
            </span>
            <h2 className="section-title mt-4">
              An outpatient hospital, by design.
            </h2>
            <p className="section-lead">
              We focus on the care we can deliver well. When a patient needs
              advanced surgery or intensive care, we say so early, stabilise
              them, and coordinate a referral to a trusted partner.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-highlight/10 text-highlight">
                <CheckCircle2 className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                What we handle here
              </h3>
              <ul className="mt-4 space-y-2.5">
                {weHandle.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-highlight" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-amber-200 bg-amber-50/60 p-6 shadow-sm">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <ArrowUpRight className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                What we refer
              </h3>
              <ul className="mt-4 space-y-2.5">
                {weRefer.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-amber-800">
                Referrals go to county and national referral facilities in
                Busia, Kakamega, Kisumu or Eldoret, depending on the need.
              </p>
            </div>

            <div className="rounded-3xl border border-primary-100 bg-white p-6 shadow-sm">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-800">
                <Handshake className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                How a referral works
              </h3>
              <ol className="mt-4 space-y-3">
                {[
                  "We stabilise the patient and explain why referral is needed.",
                  "Our team calls the receiving facility and shares a clinical summary.",
                  "We help arrange ambulance transport where required.",
                  "We follow up after your visit and continue your care at home.",
                ].map((item, index) => (
                  <li key={item} className="flex gap-3 text-sm text-slate-600">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-50 text-xs font-bold text-primary-800">
                      {index + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 text-highlight" />
              <p className="text-sm text-slate-600">
                <span className="font-semibold text-slate-900">
                  Payment & cover:
                </span>{" "}
                We assist with SHA, NHIF legacy claims and private insurance
                paperwork. Ask at the counter before treatment begins.
              </p>
            </div>
            <p className="flex shrink-0 items-center gap-2 text-xs font-medium text-slate-500">
              <Clock className="h-4 w-4" />
              {site.shortHours}
            </p>
          </div>
        </div>
      </section>

      <CTABanner />
    </main>
  );
}

