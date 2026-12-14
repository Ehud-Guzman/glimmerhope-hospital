import { Link } from "react-router-dom";
import { ArrowRight, MapPin, PhoneCall } from "lucide-react";
import { services } from "../../data/servicesData";
import { site } from "../../data/site";

export default function ServicesDropdown({ variant = "desktop", closeMenu }) {
  if (variant === "mobile") {
    return (
      <div className="mt-2 space-y-1 rounded-2xl border border-slate-200 bg-slate-50 p-2">
        {services.map(({ slug, name, icon: Icon, badge }) => (
          <Link
            key={slug}
            to={`/services/${slug}`}
            onClick={closeMenu}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-white hover:text-primary-800"
          >
            <Icon className="h-4 w-4 text-primary-700" />
            <span className="flex-1">{name}</span>
            {badge && (
              <span className="rounded-full bg-secondary-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-secondary-800">
                {badge}
              </span>
            )}
          </Link>
        ))}
        <Link
          to="/services"
          onClick={closeMenu}
          className="flex items-center justify-between rounded-xl bg-white px-3 py-2.5 text-sm font-semibold text-primary-800"
        >
          View all services
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="w-[540px] rounded-2xl border border-slate-200 bg-white p-3 shadow-card">
      <div className="grid grid-cols-2 gap-1">
        {services.map(({ slug, name, icon: Icon, tagline, badge }) => (
          <Link
            key={slug}
            to={`/services/${slug}`}
            onClick={closeMenu}
            className="group flex gap-3 rounded-xl p-3 transition hover:bg-slate-50"
          >
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-800 ring-1 ring-inset ring-primary-100">
              <Icon className="h-4 w-4" />
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-800 group-hover:text-primary-800">
                {name}
                {badge && (
                  <span className="rounded-full bg-secondary-100 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-secondary-800">
                    {badge}
                  </span>
                )}
              </span>
              <span className="mt-0.5 block text-xs leading-snug text-slate-500">
                {tagline}
              </span>
            </span>
          </Link>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between border-t border-slate-100 px-2 pt-3 text-xs">
        <span className="flex items-center gap-1.5 text-slate-500">
          <MapPin className="h-3.5 w-3.5 text-primary-700" />
          {site.location}
        </span>
        <a
          href={site.emergencyHref}
          className="flex items-center gap-1.5 font-semibold text-red-600"
        >
          <PhoneCall className="h-3.5 w-3.5" />
          24/7 emergency
        </a>
      </div>
    </div>
  );
}
