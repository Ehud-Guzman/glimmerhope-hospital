import { useState } from "react";
import { Link } from "react-router-dom";
import DesktopMenu from "./navbar/DesktopMenu";
import MobileMenu from "./navbar/MobileMenu";

// Make sure ACTIVE_TIER comes from your config
import { ACTIVE_TIER } from "../../config";

export default function Navbar({ enabledFeatures }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-teal-800 via-teal-700 to-teal-800 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center px-4 py-3">
        {/* Logo - Hospital/Healthcare Theme */}
        <Link to="/" className="flex items-center group">
          <div className="relative flex items-center justify-center w-11 h-11 bg-white rounded-lg mr-3 shadow-md transform transition-transform group-hover:scale-105">
            {/* Cross/Hospital symbol */}
            <div className="absolute w-6 h-1.5 bg-teal-600 rounded-full"></div>
            <div className="absolute w-1.5 h-6 bg-teal-600 rounded-full"></div>
            {/* Subtle heartbeat pulse effect */}
            <div className="absolute inset-0 rounded-lg animate-pulse bg-teal-100 opacity-20"></div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold leading-tight tracking-wide text-white">
              Glimmer<span className="text-teal-200">Hope</span>
            </span>
            <span className="text-xs text-teal-200/80 font-medium tracking-wider">
              Compassion • Care • Healing
            </span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <DesktopMenu enabledFeatures={enabledFeatures} activeTier={ACTIVE_TIER} />

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden focus:outline-none text-white p-2 hover:bg-teal-700 rounded-lg transition-colors"
          aria-label="Toggle menu"
        >
          {open ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <MobileMenu
          enabledFeatures={enabledFeatures}
          activeTier={ACTIVE_TIER}
          closeMenu={() => setOpen(false)}
        />
      )}
    </nav>
  );
}