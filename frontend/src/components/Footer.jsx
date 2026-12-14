import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Clock, Facebook, Instagram, Linkedin, Mail, MapPin, MessageCircle, PhoneCall, ShieldCheck } from "lucide-react";
import Logo from "./Logo";
import { site } from "../data/site";
import { services } from "../data/servicesData";
import { ACTIVE_TIER } from "../../config";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Our services", to: "/services" },
  { label: "Specialist consultancy", to: "/consultancy" },
  { label: "Our team", to: "/doctors" },
  { label: "About Stirling", to: "/about" },
  { label: "Book an appointment", to: "/book" },
];

const socialIcons = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-slate-950 text-slate-300">
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-primary-700/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-secondary-700/10 blur-3xl" />

      <div className="container-page relative">
        <div className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              An outpatient-focused hospital in Busia Town, caring for families
              across Busia County — with a new specialist consultancy branch
              bringing expert opinions closer to home.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href={site.phoneHref}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-white transition hover:border-white/20 hover:bg-white/10"
              >
                <PhoneCall className="h-3.5 w-3.5 text-primary-300" />
                {site.phoneDisplay}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-white transition hover:border-white/20 hover:bg-white/10"
              >
                <Mail className="h-3.5 w-3.5 text-primary-300" />
                Email us
              </a>
            </div>

            <div className="mt-6 flex gap-2">
              {site.socials.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:-translate-y-0.5 hover:bg-primary-700 hover:text-white"
                  >
                    {Icon ? <Icon className="h-4 w-4" /> : social.label[0]}
                  </a>
                );
              })}
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:-translate-y-0.5 hover:bg-[#25D366] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-slate-400 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
              Our services
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-slate-400 transition hover:text-white"
                  >
                    {service.name}
                    {service.badge && (
                      <span className="rounded-full bg-secondary-500/20 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-secondary-300">
                        {service.badge}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 font-semibold text-primary-300 transition hover:text-white"
                >
                  All services
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Visit */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
              Visit us
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-slate-400">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-300" />
                <span>
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary-300" />
                <span>
                  {site.shortHours}
                  <br />
                  <span className="text-red-300">
                    Emergency & ambulance · 24/7
                  </span>
                </span>
              </li>
              <li className="flex gap-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary-300" />
                <span>SHA & private insurance assistance available</span>
              </li>
            </ul>

            <a
              href={site.emergencyHref}
              className="mt-5 flex items-center justify-between rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs font-semibold text-red-200 transition hover:bg-red-500/15"
            >
              <span className="flex items-center gap-2">
                <PhoneCall className="h-3.5 w-3.5" />
                Emergency line
              </span>
              <span className="flex items-center gap-1 text-red-100">
                Call now <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>
              © {new Date().getFullYear()} {site.name}, Busia. All rights
              reserved.
            </span>
            {ACTIVE_TIER === "admin" && (
              <>
                <span className="text-slate-700">|</span>
                <Link
                  to="/admin"
                  className="text-slate-400 transition hover:text-white"
                >
                  Admin demo
                </Link>
              </>
            )}
          </p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>Website by</span>
            <a
              href="https://glimmerink.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary-300 transition hover:text-white"
            >
              GlimmerInk Creations
            </a>
            <span className="text-slate-700">|</span>
            <span>
              For life-threatening emergencies in Kenya, call{" "}
              <span className="font-semibold text-slate-300">999</span> or{" "}
              <span className="font-semibold text-slate-300">112</span>.
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}

