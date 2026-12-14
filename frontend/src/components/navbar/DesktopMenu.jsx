import { Link, useLocation } from "react-router-dom";
import { CalendarCheck, ChevronDown } from "lucide-react";
import ServicesDropdown from "./ServicesDropdown";
import { navItems } from "./navItems";

export default function DesktopMenu({ enabledFeatures = {}, activeTier }) {
  const { pathname } = useLocation();

  const isActive = (item) =>
    item.path === "/" ? pathname === "/" : pathname.startsWith(item.path);

  const visibleItems = navItems.filter(
    (item) =>
      enabledFeatures[item.feature] &&
      (!item.adminOnly || activeTier === "admin")
  );

  return (
    <div className="hidden items-center gap-1 lg:flex">
      <ul className="flex items-center gap-0.5">
        {visibleItems.map((item) => (
          <li
            key={item.name}
            className={item.hasDropdown ? "group relative" : "relative"}
          >
            <Link
              to={item.path}
              aria-current={isActive(item) ? "page" : undefined}
              className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold transition ${
                isActive(item)
                  ? "bg-primary-50 text-primary-800"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              {item.name}
              {item.badge && (
                <span className="rounded-full bg-secondary-100 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-secondary-800">
                  {item.badge}
                </span>
              )}
              {item.hasDropdown && (
                <ChevronDown className="h-3.5 w-3.5 text-slate-400 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
              )}
            </Link>

            {item.hasDropdown && (
              <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <ServicesDropdown closeMenu={() => {}} />
              </div>
            )}
          </li>
        ))}
      </ul>

      <div className="ml-2 flex items-center gap-1.5 border-l border-slate-200 pl-3">
        {enabledFeatures.emergency && (
          <Link
            to="/emergency"
            className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-red-600" />
            </span>
            Emergency
          </Link>
        )}
        {enabledFeatures.appointments && (
          <Link to="/book" className="btn-primary !px-5 !py-2.5">
            <CalendarCheck className="h-4 w-4" />
            Book a visit
          </Link>
        )}
      </div>
    </div>
  );
}

