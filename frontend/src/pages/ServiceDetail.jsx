import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  PhoneCall,
  Quote,
  ShieldCheck,
} from "lucide-react";
import PageHero from "../components/PageHero";
import CTABanner from "../components/CTABanner";
import NotFound from "./NotFound";
import { getService, services } from "../data/servicesData";
import { site } from "../data/site";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);

  if (!service) return <NotFound />;

  const Icon = service.icon;
  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <main className="bg-slate-50">
      <PageHero
        section={service.name}
        parent={{ label: "Services", to: "/services" }}
        eyebrow={
          <>
            <Icon className="h-3.5 w-3.5" />
            {service.badge || "GoodHope service"}
          </>
        }
        title={service.name}
        description={service.description}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            to={`/book?service=${encodeURIComponent(service.name)}`}
            className="btn-primary"
          >
            <CalendarCheck className="h-4 w-4" />
            Book this service
          </Link>
          <a href={site.phoneHref} className="btn-secondary">
            <PhoneCall className="h-4 w-4" />
            Call {site.phoneDisplay}
          </a>
        </div>
      </PageHero>

      <section className="section bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
          {/* Main content */}
          <div>
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
              <img
                src={service.image}
                alt={service.name}
                className="h-64 w-full object-cover sm:h-80"
                loading="lazy"
              />
            </div>

            <div className="mt-8">
              <h2 className="font-display text-2xl font-bold text-slate-950">
                About this service
              </h2>
              <p className="mt-3 leading-relaxed text-slate-600">
                {service.overview}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="rounded-full bg-primary-50 px-3 py-1.5 text-xs font-semibold text-primary-800 ring-1 ring-inset ring-primary-100"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <h2 className="font-display text-2xl font-bold text-slate-950">
                What we offer
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {service.services.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 transition hover:border-primary-200 hover:bg-white"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-highlight" />
                      <h3 className="text-sm font-bold text-slate-900">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <h2 className="font-display text-2xl font-bold text-slate-950">
                How your visit works
              </h2>
              <ol className="mt-5 space-y-4">
                {service.steps.map((step, index) => (
                  <li
                    key={step.title}
                    className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-900 font-display text-sm font-bold text-white">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-10">
              <h2 className="font-display text-2xl font-bold text-slate-950">
                Common questions
              </h2>
              <div className="mt-5 space-y-3">
                {service.faqs.map((faq) => (
                  <details
                    key={faq.q}
                    className="group rounded-2xl border border-slate-200 bg-white p-5 open:border-primary-200 open:shadow-sm"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-slate-900">
                      {faq.q}
                      <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {faq.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>

            <figure className="mt-10 rounded-3xl bg-gradient-to-br from-primary-50 to-secondary-50/40 p-6 sm:p-8">
              <Quote className="h-8 w-8 text-primary-200" />
              <blockquote className="mt-3 font-display text-lg font-semibold leading-relaxed text-slate-800 sm:text-xl">
                &ldquo;{service.testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <img
                  src={service.testimonial.avatar}
                  alt={service.testimonial.name}
                  className="h-10 w-10 rounded-full object-cover ring-2 ring-white"
                  loading="lazy"
                />
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {service.testimonial.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {service.testimonial.location}
                  </p>
                </div>
              </figcaption>
            </figure>
          </div>


          {/* Sidebar */}
          <aside className="space-y-4 lg:sticky lg:top-28 lg:h-fit">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
              <h2 className="font-display text-lg font-bold text-slate-950">
                Visit us for this service
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-700" />
                  <span>
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary-700" />
                  <span>
                    {service.slug === "emergency-urgent-care"
                      ? "Open 24 hours, every day"
                      : site.hours[0].value}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-primary-700" />
                  <a href={site.phoneHref} className="hover:text-primary-800">
                    {site.phoneDisplay}
                  </a>
                </li>
              </ul>

              <Link
                to={`/book?service=${encodeURIComponent(service.name)}`}
                className="btn-primary mt-5 w-full"
              >
                <CalendarCheck className="h-4 w-4" />
                Book an appointment
              </Link>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary mt-2 w-full"
              >
                <MessageCircle className="h-4 w-4" />
                Ask on WhatsApp
              </a>
            </div>

            <div className="rounded-3xl border border-primary-100 bg-primary-50/60 p-5">
              <div className="flex items-center gap-2 text-primary-900">
                <ShieldCheck className="h-4 w-4" />
                <p className="text-sm font-bold">Our scope, clearly stated</p>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                GoodHope is an outpatient-focused hospital. Complex surgery and
                intensive care are referred to trusted county and national
                facilities, with our team coordinating the handover.
              </p>
              <a
                href={site.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-primary-800"
              >
                Get directions
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-900 p-5 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary-300">
                Emergency?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Our urgent care line is answered 24 hours a day.
              </p>
              <a
                href={site.emergencyHref}
                className="mt-3 flex items-center justify-between rounded-xl bg-red-500/15 px-3.5 py-2.5 text-sm font-semibold text-red-200 transition hover:bg-red-500/25"
              >
                Call now
                <PhoneCall className="h-4 w-4" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">Explore further</span>
              <h2 className="section-title mt-4">Related services</h2>
            </div>
            <Link to="/services" className="link-arrow">
              All services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {related.map((item) => {
              const RelatedIcon = item.icon;
              return (
                <Link
                  key={item.slug}
                  to={`/services/${item.slug}`}
                  className="group overflow-hidden rounded-3xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-primary-200 hover:shadow-card"
                >
                  <div className="relative h-32 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white/95 text-primary-800">
                      <RelatedIcon className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-sm font-bold text-slate-900 group-hover:text-primary-800">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CTABanner />
    </main>
  );
}

