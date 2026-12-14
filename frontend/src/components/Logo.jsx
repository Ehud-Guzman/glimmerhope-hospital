import { Link } from "react-router-dom";
import { HeartPulse } from "lucide-react";
import { site } from "../data/site";

/**
 * GoodHope wordmark. `light` is used on dark backgrounds (footer / mobile menu).
 * `compact` hides the descriptor line on tight layouts.
 */
export default function Logo({ light = false, compact = false, onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="group inline-flex items-center gap-3"
      aria-label={`${site.name} — home`}
    >
      <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary via-primary-800 to-secondary-700 text-white shadow-soft transition-transform duration-300 group-hover:-translate-y-0.5">
        <HeartPulse className="h-5 w-5" strokeWidth={2.2} />
        <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-secondary-400 ring-2 ring-white" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-xl font-extrabold tracking-tight ${
            light ? "text-white" : "text-slate-950"
          }`}
        >
          GoodHope
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] ${
              light ? "text-primary-200" : "text-slate-500"
            }`}
          >
            Hospital · Busia
          </span>
        )}
      </span>
    </Link>
  );
}
