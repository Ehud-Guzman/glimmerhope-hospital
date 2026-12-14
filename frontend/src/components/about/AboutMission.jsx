import {
  Eye,
  HeartHandshake,
  ShieldCheck,
  Target,
  Users,
  Wallet,
} from "lucide-react";

const values = [
  {
    icon: HeartHandshake,
    title: "Compassion",
    text: "We treat people the way we would want our own family treated — with dignity and patience.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    text: "If a service is outside our scope, we say so and help you find the right care.",
  },
  {
    icon: Wallet,
    title: "Affordability",
    text: "Clear prices, no hidden charges, and honest advice about what you actually need.",
  },
  {
    icon: Users,
    title: "Community",
    text: "We are part of Busia. Our outreach and employment stay local wherever possible.",
  },
];

export default function AboutMission() {
  return (
    <section className="section bg-slate-50">
      <div className="container-page">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-3xl border border-primary-100 bg-white p-7 shadow-sm sm:p-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-800">
              <Target className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-display text-xl font-bold text-slate-950">
              Our mission
            </h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              To provide accessible, dependable outpatient and specialist care
              in Busia — delivered by a team that listens, explains clearly and
              treats every patient with respect.
            </p>
          </div>

          <div className="rounded-3xl border border-secondary-100 bg-white p-7 shadow-sm sm:p-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary-50 text-secondary-700">
              <Eye className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-display text-xl font-bold text-slate-950">
              Our vision
            </h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              A Busia where families can get the right diagnosis, the right
              specialist opinion and the right follow-up — without losing a
              day&apos;s work or a week&apos;s income to travel.
            </p>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="font-display text-lg font-bold text-slate-950">
            What we stand for
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <span className="icon-badge">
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
      </div>
    </section>
  );
}
