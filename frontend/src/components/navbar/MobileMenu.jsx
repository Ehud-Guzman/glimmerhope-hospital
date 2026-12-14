import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  CalendarCheck,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  PhoneCall,
} from "lucide-react";
import ServicesDropdown from "./ServicesDropdown";
import { navItems } from "./navItems";
import { site } from "../../data/site";

export default function MobileMenu({ enabledFeatures = {}, activeTier, closeMenu }) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const { pathname } = useLocation();

  const isActive = (item) =>
    item.path === "/" ? pathname === "/" : pathname.startsWith(item.path);

  const visibleItems = navItems.filter(
    (item) =>
      enabledFeatures[item.feature] &&
      (!item.adminOnly || activeTier === "admin")
  );

  return (
    <div
      id="mobile-menu"
      className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-200 bg-white px-5 pb-8 pt-4 lg:hidden"
    >
      <ul className="flex flex-col gap-1">
        {visibleItems.map((item) =>
          item.hasDropdown ? (
            <li key={item.name}>
              <button
                type="button"
                onClick={() => setServicesOpen((value) => !value)}
                aria-expanded={servicesOpen}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
                  isActive(item)
                    ? "bg-primary-50 text-primary-800"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <item.icon className="h-5 w-5 text-primary-700" />
                {item.name}
                <ChevronDown
                  className={`ml-auto h-4 w-4 text-slate-400 transition-transform ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {servicesOpen && (
                <ServicesDropdown variant="mobile" closeMenu={closeMenu} />
              )}
            </li>
          ) : (
            <li key={item.name}>
              <Link
                to={item.path}
                onClick={closeMenu}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
                  isActive(item)
                    ? "bg-primary-50 text-primary-800"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <item.icon className="h-5 w-5 text-primary-700" />
                {item.name}
                {item.badge && (
                  <span className="ml-auto rounded-full bg-secondary-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-secondary-800">
                    {item.badge}
                  </span>
                )}
              </Link>
            </li>
          )
        )}
      </ul>

      <div className="mt-4 grid gap-2">
        {enabledFeatures.appointments && (
          <Link to="/book" onClick={closeMenu} className="btn-primary w-full">
            <CalendarCheck className="h-4 w-4" />
            Book an appointment
          </Link>
        )}
        <div className="grid grid-cols-2 gap-2">
          <a href={site.phoneHref} className="btn-secondary !px-4">
            <PhoneCall className="h-4 w-4" />
            Call us
          </a>
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary !px-4"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
      </div>

      <div className="mt-5 space-y-2 rounded-2xl bg-slate-50 p-4 text-xs text-slate-600">
        <p className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-700" />
          {site.address.line1}, {site.address.line2}
        </p>
        <p className="flex items-start gap-2">
          <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-700" />
          {site.shortHours} · Emergency 24/7
        </p>
      </div>
    </div>
  );
}

