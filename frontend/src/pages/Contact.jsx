import { ArrowUpRight, Clock, MapPin, PhoneCall } from "lucide-react";
import PageHero from "../components/PageHero";
import ContactInfo from "../components/contact/ContactInfo";
import ContactForm from "../components/contact/ContactForm";
import { site } from "../data/site";

export default function Contact() {
  return (
    <main className="bg-slate-50">
      <PageHero
        section="Contact"
        eyebrow={
          <>
            <PhoneCall className="h-3.5 w-3.5" />
            We are here to help
          </>
        }
        title="Talk to a real person."
        description="Questions about a visit, a result or a specialist appointment? Call, message or stop by the hospital in Busia Town. We will point you in the right direction."
      >
        <div className="flex flex-wrap gap-2 text-xs text-slate-600">
          <a
            href={site.phoneHref}
            className="flex items-center gap-2 rounded-full bg-white px-3.5 py-2 font-semibold shadow-sm ring-1 ring-slate-200 transition hover:text-primary-800"
          >
            <PhoneCall className="h-3.5 w-3.5 text-primary-700" />
            {site.phoneDisplay}
          </a>
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-white px-3.5 py-2 font-semibold shadow-sm ring-1 ring-slate-200 transition hover:text-primary-800"
          >
            WhatsApp the front desk
          </a>
          <span className="flex items-center gap-2 rounded-full bg-white px-3.5 py-2 ring-1 ring-slate-200">
            <Clock className="h-3.5 w-3.5 text-primary-700" />
            {site.shortHours}
          </span>
        </div>
      </PageHero>

      <section className="section bg-slate-50">
        <div className="container-page grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <ContactInfo />
          <ContactForm />
        </div>
      </section>

      <section className="pb-16 sm:pb-20">
        <div className="container-page">
          <div className="flex flex-col gap-4 rounded-t-3xl border border-slate-200 bg-slate-950 px-6 py-5 text-white sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="relative mt-1 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
              </span>
              <div>
                <p className="text-sm font-bold">
                  Emergency & ambulance · 24 hours
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  For life-threatening incidents in Kenya, also call 999 or 112.
                </p>
              </div>
            </div>
            <a
              href={site.emergencyHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-red-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600"
            >
              <PhoneCall className="h-4 w-4" />
              Call emergency line
            </a>
          </div>

          <div className="overflow-hidden rounded-b-3xl border border-t-0 border-slate-200 bg-white shadow-sm">
            <iframe
              title="Map showing GoodHope Hospital in Busia Town, Kenya"
              src={site.mapEmbed}
              width="100%"
              height="360"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-start gap-2 text-sm text-slate-600">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-700" />
                <span>
                  <span className="block font-semibold text-slate-900">
                    {site.address.line1}
                  </span>
                  {site.address.line2} · Opposite the main bus stage
                </span>
              </p>
              <a
                href={site.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-800"
              >
                Open in Google Maps
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
