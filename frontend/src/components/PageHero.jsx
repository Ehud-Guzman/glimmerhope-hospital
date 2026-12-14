import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

/**
 * Consistent inner-page header with breadcrumb, eyebrow, title and description.
 * `parent` lets detail pages point back to a listing page.
 */
export default function PageHero({
  section,
  parent = { label: "Home", to: "/" },
  eyebrow,
  title,
  description,
  children,
}) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-primary-50/80 via-white to-slate-50">
      <div className="pointer-events-none absolute -right-24 -top-20 h-72 w-72 rounded-full bg-secondary-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-primary-200/40 blur-3xl" />

      <div className="container-page relative py-12 sm:py-16 lg:py-20">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500"
        >
          <Link to={parent.to} className="transition hover:text-primary-800">
            {parent.label}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="font-medium text-slate-700">{section}</span>
        </nav>

        <div className="mt-6 max-w-3xl">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-[2.9rem]">
            {title}
          </h1>
          {description && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {description}
            </p>
          )}
          {children && <div className="mt-7">{children}</div>}
        </div>
      </div>
    </section>
  );
}
