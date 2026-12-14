import {
  Activity,
  AlertTriangle,
  Ambulance,
  ArrowRight,
  Baby,
  Brain,
  CheckCircle2,
  Clock,
  HeartPulse,
  MapPin,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import PageHero from "../components/PageHero";
import { site } from "../data/site";

const warningSigns = [
  {
    icon: HeartPulse,
    title: "Chest pain or pressure",
    text: "Especially with sweating, nausea or pain spreading to the arm or jaw.",
  },
  {
    icon: Activity,
    title: "Difficulty breathing",
    text: "Struggling to breathe, blue lips, or an asthma attack that is not settling.",
  },
  {
    icon: AlertTriangle,
    title: "Severe bleeding or injury",
    text: "Deep wounds, heavy bleeding, burns, or a serious road traffic accident.",
  },
  {
    icon: Brain,
    title: "Signs of stroke",
    text: "Face drooping, sudden weakness on one side, confusion or slurred speech.",
  },
  {
    icon: Baby,
    title: "A very sick child",
    text: "High fever, convulsions, unusual sleepiness, or refusing to feed or drink.",
  },
  {
    icon: Ambulance,
    title: "Poisoning or accidents",
    text: "Swallowed chemicals, snake bites, electric shock or a fall from height.",
  },
];

const arrivalSteps = [
  "Triage: a clinician assesses how urgent the patient is before paperwork.",
  "Treatment: first aid, pain relief and stabilisation begin immediately.",
  "Decision: we discuss whether we can treat here or need to refer.",
  "Handover: if referring, we call ahead, prepare records and arrange transport.",
];

export default function EmergencyP() {
  return (
    <main className="bg-slate-50">
      <PageHero
        section="Emergency & urgent care"
        eyebrow={
          <>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-red-600" />
            </span>
            Open 24 hours
          </>
        }
        title="Help is available, day or night."
        description="Our urgent care team is here around the clock to assess, stabilise and treat urgent problems — or to arrange a safe referral when advanced care is needed."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={site.emergencyHref} className="btn-danger">
            <PhoneCall className="h-4 w-4" />
            Call {site.emergencyDisplay}
          </a>
          <a href="tel:999" className="btn-secondary">
            Kenya emergency: 999 / 112
          </a>
        </div>
      </PageHero>

      <section className="section bg-white">
        <div className="container-page">
          <div className="flex flex-col gap-4 rounded-2xl border border-red-200 bg-red-50 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              <p className="text-sm leading-relaxed text-red-900">
                <span className="font-bold">Life-threatening emergency?</span>{" "}
                Call Kenya&apos;s emergency numbers{" "}
                <a href="tel:999" className="font-bold underline">
                  999
                </a>{" "}
                or{" "}
                <a href="tel:112" className="font-bold underline">
                  112
                </a>{" "}
                first, then alert our team so we can prepare for your arrival.
              </p>
            </div>
            <a
              href={site.emergencyHref}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              <PhoneCall className="h-4 w-4" />
              Alert GoodHope
            </a>
          </div>

          <div className="mt-10 max-w-2xl">
            <span className="eyebrow">
              <Activity className="h-3.5 w-3.5" />
              When to come urgently
            </span>
            <h2 className="section-title mt-4">
              Do not wait to see if it settles.
            </h2>
            <p className="section-lead">
              If you are unsure, call us. It is always better to be checked
              early than to arrive late.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {warningSigns.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 transition hover:border-red-200 hover:bg-white"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-sm font-bold text-slate-900">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container-page grid gap-5 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-primary-700" />
              <h2 className="font-display text-xl font-bold text-slate-950">
                What to bring
              </h2>
            </div>
            <ul className="mt-5 space-y-3">
              {[
                "Identification (ID, passport or birth certificate for a child).",
                "SHA or private insurance details, if you have cover.",
                "A list of current medicines, or the medicines themselves.",
                "Any previous test results, clinic cards or referral letters.",
                "A phone number for the patient's next of kin.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-highlight" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-xl bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-500">
              Do not delay care to look for documents. Bring what you can — the
              team can start treatment while details are confirmed.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary-700" />
              <h2 className="font-display text-xl font-bold text-slate-950">
                What happens on arrival
              </h2>
            </div>
            <ol className="mt-5 space-y-4">
              {arrivalSteps.map((step, index) => (
                <li key={step} className="flex gap-3 text-sm text-slate-600">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-900 text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <span className="pt-1">{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 rounded-xl bg-primary-50 px-4 py-3 text-xs leading-relaxed text-primary-900">
              Emergency care is never delayed while insurance or payment is
              being confirmed.
            </p>
          </div>
        </div>
      </section>


      <section className="section bg-white">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 shadow-card">
            <img
              src="/assets/images/services/ambulance.jpg"
              alt="GoodHope Hospital ambulance team on standby"
              className="h-72 w-full object-cover sm:h-96"
              loading="lazy"
            />
          </div>

          <div>
            <span className="eyebrow">
              <Ambulance className="h-3.5 w-3.5" />
              Ambulance & referrals
            </span>
            <h2 className="section-title mt-4">
              Stabilised here. Safely handed over.
            </h2>
            <p className="section-lead">
              Our ambulance supports emergencies and transfers within Busia Town
              and nearby areas, subject to availability. For conditions that need
              advanced surgery or intensive care, we coordinate the referral and
              explain every step to the family.
            </p>

            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-sm leading-relaxed text-amber-900">
              <span className="font-semibold">Honest about our scope:</span>{" "}
              GoodHope does not perform major operations or run an intensive care
              unit. We stabilise, refer and follow up — and we say so clearly.
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={site.emergencyHref} className="btn-danger">
                <PhoneCall className="h-4 w-4" />
                Emergency line
              </a>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                WhatsApp the team
              </a>
            </div>
          </div>
        </div>
      </section>


      <section className="section bg-slate-50">
        <div className="container-page">
          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-800">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-950">
                    Finding us at night
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    We are on the Kisumu–Malaba Road in Busia Town, with
                    emergency signage at the entrance. If you are coming from the
                    border or the bus stage, call and our team will guide the
                    driver.
                  </p>
                  <p className="mt-3 text-sm font-semibold text-slate-900">
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                  </p>
                  <a
                    href={site.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-arrow mt-4"
                  >
                    Get directions
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-slate-950 p-6 text-white sm:p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-secondary-300">
                Emergency contacts
              </p>
              <a
                href={site.emergencyHref}
                className="mt-4 block font-display text-2xl font-extrabold text-white hover:text-secondary-200"
              >
                {site.emergencyDisplay}
              </a>
              <p className="mt-1 text-xs text-slate-400">
                GoodHope Hospital · answered 24/7
              </p>

              <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm">
                <a
                  href="tel:999"
                  className="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5 transition hover:bg-white/10"
                >
                  <span className="text-slate-300">Kenya emergency</span>
                  <span className="font-semibold text-white">999</span>
                </a>
                <a
                  href="tel:112"
                  className="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5 transition hover:bg-white/10"
                >
                  <span className="text-slate-300">Mobile emergency</span>
                  <span className="font-semibold text-white">112</span>
                </a>
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
                Emergency care is available every day, including public holidays.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-20">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-red-100 bg-red-50 px-6 py-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              <p className="text-sm leading-relaxed text-red-900">
                <span className="font-semibold">Please do not drive yourself</span>{" "}
                if you are dizzy, bleeding heavily or in severe pain. Call for
                help or ask someone to bring you.
              </p>
            </div>
            <a href={site.emergencyHref} className="btn-danger shrink-0">
              <PhoneCall className="h-4 w-4" />
              Call for help
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

