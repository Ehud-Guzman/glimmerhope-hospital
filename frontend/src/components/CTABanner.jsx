import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarCheck,
  Clock,
  MapPin,
  MessageCircle,
  PhoneCall,
} from "lucide-react";
import { site } from "../data/site";

export default function CTABanner() {
  return (
    <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
      <div className="container-page relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 px-6 py-12 text-white shadow-glow sm:px-10 sm:py-14 lg:px-14">
        <div className="pointer-events-none absolute inset-0 bg-dots opacity-50" />
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-secondary-400/20 blur-3xl" />

        <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <span className="eyebrow-light">
              <CalendarCheck className="h-3.5 w-3.5 text-secondary-300" />
              Here when you need us
            </span>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              Your health should not wait
              <span className="block text-secondary-300">
                for a convenient day.
              </span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-primary-100 sm:text-base">
              Book a visit online, call us, or simply walk in. For urgent
              problems, our emergency line is answered 24 hours a day.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link to="/book" className="btn-light">
                Book an appointment
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={site.phoneHref} className="btn-outline-light">
                <PhoneCall className="h-4 w-4" />
                {site.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="grid gap-3">
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3.5 transition hover:bg-white/15"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#25D366]/20 text-[#4ade80]">
                <MessageCircle className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-xs text-primary-200">WhatsApp</span>
                <span className="text-sm font-semibold text-white">
                  Chat with our front desk
                </span>
              </span>
            </a>

            <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary-400/20 text-secondary-200">
                <Clock className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-xs text-primary-200">Open hours</span>
                <span className="text-sm font-semibold text-white">
                  Mon – Sat · 8:00 AM – 6:00 PM
                </span>
              </span>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white">
                <MapPin className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-xs text-primary-200">Find us</span>
                <span className="text-sm font-semibold text-white">
                  Kisumu–Malaba Road, Busia Town
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
