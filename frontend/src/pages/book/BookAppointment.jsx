import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import PageHero from "../../components/PageHero";
import AppointmentForm from "./AppointmentForm";
import { site } from "../../data/site";

const steps = [
  {
    title: "Send your request",
    text: "Tell us who you are, the service you need and a preferred time.",
  },
  {
    title: "We confirm",
    text: "Our front desk checks the clinic schedule and calls or messages you.",
  },
  {
    title: "Come in",
    text: "Arrive a few minutes early with your ID and cover details, if any.",
  },
];

export default function BookAppointment() {
  return (
    <main className="bg-slate-50">
      <PageHero
        section="Book a visit"
        eyebrow={
          <>
            <CalendarCheck className="h-3.5 w-3.5" />
            Appointments
          </>
        }
        title="Let's find you a time."
        description="Request an outpatient or specialist appointment at our Busia clinic. We will confirm the exact slot with you by phone or WhatsApp — usually the same working day."
      >
        <div className="flex flex-wrap gap-2 text-xs text-slate-600">
          <span className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 font-medium shadow-sm ring-1 ring-slate-200">
            <Clock className="h-3.5 w-3.5 text-primary-700" />
            Mon – Sat clinics
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 font-medium shadow-sm ring-1 ring-slate-200">
            <ShieldCheck className="h-3.5 w-3.5 text-highlight" />
            SHA & insurance help
          </span>
          <a
            href={site.phoneHref}
            className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 font-semibold shadow-sm ring-1 ring-slate-200 transition hover:text-primary-800"
          >
            <PhoneCall className="h-3.5 w-3.5 text-primary-700" />
            {site.phoneDisplay}
          </a>
        </div>
      </PageHero>

      <section className="section bg-slate-50">
        <div className="container-page grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-10">
          <aside className="order-2 space-y-4 lg:order-1">
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <h2 className="font-display text-lg font-bold text-slate-950">
                How booking works
              </h2>
              <ol className="mt-4 space-y-4">
                {steps.map((step, index) => (
                  <li key={step.title} className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-900 text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {step.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-4 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-500">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-highlight" />
                Walk-ins are still welcome. Booking simply reduces your waiting
                time.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <h2 className="font-display text-lg font-bold text-slate-950">
                Visit details
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-700" />
                  <span>
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary-700" />
                  {site.shortHours}
                </li>
                <li className="flex items-start gap-2.5">
                  <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-primary-700" />
                  <a href={site.phoneHref} className="hover:text-primary-800">
                    {site.phoneDisplay}
                  </a>
                </li>
              </ul>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-primary-200 hover:text-primary-800"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Ask a question on WhatsApp
              </a>
            </div>

            <div className="rounded-3xl border border-red-100 bg-red-50 p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-red-700">
                Urgent problem?
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-red-900">
                Do not wait for an online confirmation. Call our 24-hour line.
              </p>
              <a
                href={site.emergencyHref}
                className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-red-700"
              >
                <PhoneCall className="h-4 w-4" />
                {site.emergencyDisplay}
              </a>
            </div>
          </aside>

          <div className="order-1 lg:order-2">
            <AppointmentForm />
          </div>
        </div>
      </section>
    </main>
  );
}

