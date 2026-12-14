import { CheckCircle2, Quote } from "lucide-react";

const milestones = [
  "A locally owned hospital, not a branch of a distant chain.",
  "Clinical decisions made by people who understand life in Busia.",
  "Prices discussed before treatment, not after.",
  "Referrals coordinated honestly, with no pretending we do everything.",
];

export default function AboutIntro() {
  return (
    <section className="section bg-white">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <span className="eyebrow">Who we are</span>
          <h2 className="section-title mt-4">
            Started as a clinic. Grew because Busia trusted us.
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
            In 2016, a small team of clinicians opened an outpatient clinic on
            the Kisumu–Malaba Road with one conviction: people should not have
            to choose between quality care and a journey they cannot afford.
            Families came, then kept coming. We added maternal and child health,
            a laboratory, dental care, physiotherapy and a pharmacy.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            Today Stirling Hospital serves Busia Town, the wider county and
            travellers crossing at the Busia and Malaba border points. In 2025
            we opened a <strong className="text-slate-900">specialist consultancy branch</strong> so
            that a consultant review no longer means a full day on the road to
            Kisumu or Eldoret.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {milestones.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-highlight" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-2xl border border-primary-100 bg-primary-50/60 p-5">
            <Quote className="h-5 w-5 text-primary-300" />
            <p className="mt-2 font-display text-base font-semibold leading-relaxed text-primary-950">
              Our promise is simple: we will tell you what we can do, what we
              cannot do, and where to get the care you need.
            </p>
            <p className="mt-2 text-xs font-medium uppercase tracking-wide text-primary-700">
              The Stirling care team
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="grid gap-4 sm:grid-cols-2">
            <img
              src="/assets/images/patients.jpg"
              alt="A Stirling clinician speaking with a patient"
              className="h-56 w-full rounded-3xl object-cover shadow-card sm:h-72"
              loading="lazy"
            />
            <img
              src="/assets/images/pediatrics/checkup.jpg"
              alt="Child wellness check at Stirling Hospital"
              className="h-56 w-full rounded-3xl object-cover shadow-card sm:mt-10 sm:h-72"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-center shadow-card">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
              Proudly serving
            </p>
            <p className="mt-0.5 font-display text-sm font-bold text-slate-900">
              Busia County &amp; border communities
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
