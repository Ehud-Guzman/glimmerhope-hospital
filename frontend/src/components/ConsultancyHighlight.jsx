import { Link } from "react-router-dom";
import {
  ArrowRight,
  Baby,
  CalendarClock,
  CheckCircle2,
  HeartPulse,
  Scissors,
  Stethoscope,
} from "lucide-react";

const clinics = [
  {
    icon: Stethoscope,
    title: "Consultant physician",
    text: "Complex medical cases and second opinions",
  },
  {
    icon: Baby,
    title: "Paediatric reviews",
    text: "Growth, asthma and recurring infections",
  },
  {
    icon: HeartPulse,
    title: "Obstetric & gynaecology",
    text: "High-risk pregnancy and women's health",
  },
  {
    icon: Scissors,
    title: "Surgical consultation",
    text: "Assessment and referral planning",
  },
];

export default function ConsultancyHighlight() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-20 text-white sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-40" />
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-primary-600/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-secondary-600/20 blur-3xl" />

      <div className="container-page relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <span className="eyebrow-light">
            <CalendarClock className="h-3.5 w-3.5 text-secondary-300" />
            New branch · GoodHope Specialist Consultancy
          </span>
          <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
            A specialist opinion,
            <span className="text-secondary-300"> without the trip to Kisumu.</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300">
            Our new consultancy branch brings visiting specialists to Busia for
            scheduled clinics. Bring your records, get a proper review, and
            leave with a plan — no full day of travel, no bus fare, no guesswork.
          </p>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {clinics.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-secondary-300 ring-1 ring-inset ring-white/15">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{title}</p>
                  <p className="mt-0.5 text-xs leading-snug text-slate-400">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/book?service=Specialist%20Consultancy" className="btn-light">
              Request a consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/consultancy" className="btn-outline-light">
              How the clinic works
            </Link>
          </div>

          <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-400">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-secondary-400" />
            Consultation and planning only. If surgery is needed, we help arrange
            it with a trusted referral facility.
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-[2rem] border border-white/10 shadow-glow">
            <img
              src="/assets/images/doctors.jpg"
              alt="Visiting specialist reviewing notes with a GoodHope clinician"
              className="h-80 w-full object-cover sm:h-96"
              loading="lazy"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

          <div className="absolute -bottom-6 left-5 right-5 rounded-2xl border border-white/10 bg-slate-900/90 p-4 backdrop-blur sm:left-8 sm:right-auto sm:w-72">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-secondary-300">
                Clinic days
              </p>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary-400" />
              </span>
            </div>
            <p className="mt-2 font-display text-lg font-bold text-white">
              Tue & Thu · by appointment
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Limited slots each week. Share your records when booking so the
              consultant can prepare.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
