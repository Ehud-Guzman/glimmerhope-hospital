import { Link } from "react-router-dom";
import {
  ArrowRight,
  Baby,
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  HeartPulse,
  PhoneCall,
  Scissors,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import PageHero from "../components/PageHero";
import CTABanner from "../components/CTABanner";
import DoctorCard from "../components/doctors/DoctorCard";
import doctorsData from "../components/doctors/doctorsData";
import { site } from "../data/site";

const specialistAreas = [
  {
    icon: Stethoscope,
    title: "Consultant physician",
    description:
      "Complex medical cases, poorly controlled hypertension or diabetes, and second opinions on diagnosis and treatment.",
    days: "Tue & Thu",
  },
  {
    icon: Baby,
    title: "Paediatric specialist",
    description:
      "Growth concerns, recurring infections, asthma and developmental questions reviewed by a consultant paediatrician.",
    days: "By arrangement",
  },
  {
    icon: HeartPulse,
    title: "Obstetric & gynaecology",
    description:
      "High-risk pregnancy assessment, fertility questions and gynaecological concerns discussed in confidence.",
    days: "By arrangement",
  },
  {
    icon: Scissors,
    title: "Surgical consultation",
    description:
      "Assessment of surgical problems, review of imaging, and clear advice on whether an operation is needed — and where.",
    days: "By arrangement",
  },
];

const steps = [
  {
    title: "Request a slot",
    description:
      "Book online, call the consultancy line on WhatsApp, or ask your Stirling clinician to refer you.",
  },
  {
    title: "Share your records",
    description:
      "Send previous test results, scans or a referral letter so the consultant can prepare before you arrive.",
  },
  {
    title: "Meet the specialist",
    description:
      "A full, unhurried review at our Busia consultancy rooms, with time for your questions.",
  },
  {
    title: "Leave with a plan",
    description:
      "You receive a written summary and we share the plan with your regular clinician so your care stays joined up.",
  },
];

const consultants = doctorsData
  .filter((doctor) =>
    ["Specialist Consultancy", "Outpatient & General Medicine", "Maternal & Child Health"].includes(
      doctor.department
    )
  )
  .slice(0, 4);

export default function Consultancy() {
  return (
    <main className="bg-slate-50">
      <PageHero
        section="Specialist Consultancy"
        eyebrow={
          <>
            <Briefcase className="h-3.5 w-3.5" />
            New branch
          </>
        }
        title="Specialist care, now available in Busia."
        description="Stirling's new consultancy branch brings visiting specialists to Busia for scheduled clinics — so you can get a proper specialist opinion without travelling to Kisumu, Eldoret or Nairobi."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            to="/book?service=Specialist%20Consultancy"
            className="btn-primary"
          >
            <CalendarCheck className="h-4 w-4" />
            Request a consultation
          </Link>
          <a href={site.phoneHref} className="btn-secondary">
            <PhoneCall className="h-4 w-4" />
            Call {site.phoneDisplay}
          </a>
        </div>
        <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
          <span className="rounded-full bg-white px-3 py-1 ring-1 ring-slate-200">
            Tue &amp; Thu clinics
          </span>
          <span className="rounded-full bg-white px-3 py-1 ring-1 ring-slate-200">
            Appointment-based
          </span>
          <span className="rounded-full bg-white px-3 py-1 ring-1 ring-slate-200">
            Second opinions welcome
          </span>
        </div>
      </PageHero>

      <section className="section bg-white">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-slate-200 shadow-card">
              <img
                src="/assets/images/doctors.jpg"
                alt="Specialist reviewing patient records with a Stirling clinician"
                className="h-80 w-full object-cover sm:h-96"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 left-5 right-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-card sm:left-8 sm:right-auto sm:w-64">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary-50 text-secondary-700">
                  <ClipboardList className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-secondary-700">
                    Bring with you
                  </p>
                  <p className="text-sm font-semibold text-slate-900">
                    Records & scans
                  </p>
                </div>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">
                Previous results, a referral letter and a list of your current
                medicines.
              </p>
            </div>
          </div>

          <div>
            <span className="eyebrow">
              <ShieldCheck className="h-3.5 w-3.5" />
              Why we opened the branch
            </span>
            <h2 className="section-title mt-4">
              A long journey should not be the barrier to expert care.
            </h2>
            <p className="section-lead">
              Families in Busia often travel a full day for a fifteen-minute
              specialist review. We thought that was backwards. Our consultancy
              branch brings the specialist to you, and keeps your local clinician
              in the loop.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "No travel to Kisumu, Eldoret or Nairobi for a routine review.",
                "Consultants receive your records in advance, so the visit is focused.",
                "Clear written plan shared with you and your regular clinician.",
                "Confidential rooms and unhurried appointment slots.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-5 text-sm text-slate-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-highlight" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-7 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-sm leading-relaxed text-amber-900">
              <span className="font-semibold">Important:</span> this is a
              consultation service. If surgery is needed, we help arrange it
              with a trusted referral facility — we do not perform major
              operations at Stirling.
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="eyebrow">Specialist areas</span>
            <h2 className="section-title mt-4">Who would you like to see?</h2>
            <p className="section-lead">
              Clinic days depend on the visiting consultant. Call us to confirm
              the next available slot for the specialist you need.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {specialistAreas.map(({ icon: Icon, title, description, days }) => (
              <div
                key={title}
                className="rounded-3xl border border-slate-200 bg-white p-6 transition hover:border-primary-200 hover:shadow-card"
              >
                <div className="flex items-start justify-between">
                  <span className="icon-badge">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-primary-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-primary-800">
                    {days}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="section bg-white">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="eyebrow">How it works</span>
            <h2 className="section-title mt-4">
              Four steps from enquiry to a clear plan.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="relative rounded-3xl border border-slate-200 bg-slate-50/60 p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-900 font-display text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <div className="rounded-3xl border border-primary-100 bg-primary-50/60 p-6">
              <div className="flex items-center gap-2 text-primary-900">
                <ShieldCheck className="h-5 w-5" />
                <h3 className="font-display text-base font-bold">
                  Fees & insurance
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Specialist consultation fees are confirmed when your slot is
                booked, before you commit. We assist with SHA and private
                insurance paperwork where your cover applies.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-base font-bold text-slate-900">
                Clinic schedule
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span>Consultant physician</span>
                  <span className="font-semibold text-slate-900">Tue & Thu</span>
                </li>
                <li className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span>Paediatrics & women's health</span>
                  <span className="font-semibold text-slate-900">By arrangement</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Surgical second opinions</span>
                  <span className="font-semibold text-slate-900">By arrangement</span>
                </li>
              </ul>
              <p className="mt-3 text-xs text-slate-500">
                Slots are limited. Call {site.phoneDisplay} to confirm the next
                clinic.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Your consultants</span>
              <h2 className="section-title mt-4">
                Experienced clinicians, close to home.
              </h2>
              <p className="section-lead">
                Lead consultants and senior clinicians who support the
                consultancy branch and your ongoing care.
              </p>
            </div>
            <Link to="/doctors" className="link-arrow shrink-0">
              Meet the full team
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {consultants.map((doctor) => (
              <DoctorCard key={doctor.name} doctor={doctor} />
            ))}
          </div>
        </div>
      </section>


      <section className="section bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <span className="eyebrow">Before you book</span>
            <h2 className="section-title mt-4">Questions we hear often.</h2>
            <p className="section-lead">
              Still unsure? Call the hospital and ask for the consultancy desk.
              We will tell you honestly whether a specialist review is the right
              next step.
            </p>
            <a href={site.phoneHref} className="btn-secondary mt-6">
              <PhoneCall className="h-4 w-4" />
              {site.phoneDisplay}
            </a>
          </div>

          <div className="space-y-3">
            {[
              {
                q: "Do I need a referral from a doctor?",
                a: "A referral helps, but it is not required. You can book directly if you have a specific concern or previous records. If you are unsure, book an outpatient consultation first and we will guide you.",
              },
              {
                q: "Will the consultant perform surgery at Stirling?",
                a: "No. The consultancy branch is for assessment, second opinions and planning. If an operation is needed, we explain the options and help arrange it with a trusted referral facility in Busia, Kakamega, Kisumu or Eldoret.",
              },
              {
                q: "Can I use my SHA or private insurance?",
                a: "We assist with SHA and private insurance paperwork where your cover applies. Please carry your identification and cover details, and confirm the consultation fee when booking.",
              },
            ].map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-slate-200 bg-white p-5 open:border-primary-200 open:shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-slate-900">
                  {faq.q}
                  <span className="text-lg leading-none text-slate-400 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </main>
  );
}

