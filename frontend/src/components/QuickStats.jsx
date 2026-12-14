import {
  Ambulance,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";
import { site } from "../data/site";

const icons = [Users, Stethoscope, HeartPulse, Ambulance];

export default function QuickStats() {
  return (
    <section className="relative z-10 -mt-8 sm:-mt-10">
      <div className="container-page">
        <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-card">
          <dl className="grid grid-cols-2 divide-slate-100 lg:grid-cols-4 lg:divide-x">
            {site.stats.map((stat, index) => {
              const Icon = icons[index] || HeartPulse;
              return (
                <div
                  key={stat.label}
                  className="flex items-start gap-3 px-5 py-6 sm:px-6 lg:py-7"
                >
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-800 ring-1 ring-inset ring-primary-100">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <dt className="font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                      {stat.value}
                    </dt>
                    <dd className="mt-1 text-xs leading-snug text-slate-500 sm:text-sm">
                      {stat.label}
                    </dd>
                  </div>
                </div>
              );
            })}
          </dl>

          <div className="flex flex-col items-start justify-between gap-2 border-t border-slate-100 bg-slate-50/70 px-5 py-3 text-xs text-slate-600 sm:flex-row sm:items-center sm:px-6">
            <p className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-highlight" />
              We assist with SHA, NHIF legacy claims and private insurance
              paperwork.
            </p>
            <p className="font-medium text-slate-500">
              M-PESA, cash &amp; card · no hidden charges
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
