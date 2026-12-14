import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Clock, MapPin, Menu, PhoneCall, X } from "lucide-react";
import DesktopMenu from "./navbar/DesktopMenu";
import MobileMenu from "./navbar/MobileMenu";
import Logo from "./Logo";
import { site } from "../data/site";
import { ACTIVE_TIER } from "../../config";

export default function Navbar({ enabledFeatures = {} }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar */}
      <div className="hidden bg-slate-950 text-slate-300 md:block">
        <div className="container-page flex items-center justify-between gap-6 py-2 text-[11px]">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-primary-300" />
              {site.address.line1}, {site.address.line2}
            </span>
            <span className="hidden items-center gap-1.5 sm:flex">
              <Clock className="h-3.5 w-3.5 text-primary-300" />
              {site.shortHours}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              WhatsApp us
            </a>
            <span className="h-3 w-px bg-white/15" />
            <a
              href={site.emergencyHref}
              className="flex items-center gap-1.5 font-semibold text-red-300 transition hover:text-red-200"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red-400" />
              </span>
              24/7 emergency · {site.emergencyDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-[76px]">
          <Logo onClick={() => setOpen(false)} />

          <DesktopMenu
            enabledFeatures={enabledFeatures}
            activeTier={ACTIVE_TIER}
          />

          <div className="flex items-center gap-1.5 lg:hidden">
            <a
              href={site.emergencyHref}
              aria-label="Call the emergency line"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-600 transition hover:bg-red-100"
            >
              <PhoneCall className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-800 transition hover:bg-slate-200"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <MobileMenu
            enabledFeatures={enabledFeatures}
            activeTier={ACTIVE_TIER}
            closeMenu={() => setOpen(false)}
          />
        )}
      </nav>
    </header>
  );
}

