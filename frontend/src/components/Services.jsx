import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Stethoscope } from "lucide-react";
import { services } from "../data/servicesData";

export default function Services() {
  return (
    <section className="section bg-white" id="services">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">
              <Stethoscope className="h-3.5 w-3.5" />
              Our services
            </span>
            <h2 className="section-title mt-4">
              Care for every stage of life.
            </h2>
            <p className="section-lead">
              Eight core services under one roof in Busia Town — from everyday
              consultations and maternal care to dental, laboratory and
              specialist reviews.
            </p>
          </div>
          <Link to="/services" className="link-arrow shrink-0">
            View all services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ slug, name, description, icon: Icon, badge }, index) => (
            <Link
              key={slug}
              to={`/services/${slug}`}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-card"
            >
              <div className="flex items-start justify-between">
                <span className="icon-badge transition group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                {badge ? (
                  <span className="rounded-full bg-secondary-50 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-secondary-700 ring-1 ring-inset ring-secondary-100">
                    {badge}
                  </span>
                ) : (
                  <span className="font-display text-xs font-bold tracking-wide text-slate-300">
                    0{index + 1}
                  </span>
                )}
              </div>
              <h3 className="mt-5 font-display text-base font-bold leading-snug text-slate-900 group-hover:text-primary-800">
                {name}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">
                {description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-primary-800">
                Learn more
                <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-primary-100 bg-primary-50/60 p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-relaxed text-slate-700">
            <span className="font-semibold text-slate-900">
              Need something we do not offer?
            </span>{" "}
            We are an outpatient-focused hospital. For complex surgery or
            intensive care, we stabilise and coordinate a referral to a trusted
            partner facility — and follow up on your care.
          </p>
          <Link to="/contact" className="btn-secondary shrink-0">
            Talk to our team
          </Link>
        </div>
      </div>
    </section>
  );
}
