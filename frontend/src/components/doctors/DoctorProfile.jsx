import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  Clock,
  GraduationCap,
  Languages,
  MapPin,
  PhoneCall,
  Quote,
  Star,
  Stethoscope,
} from "lucide-react";
import doctorsData from "./doctorsData";
import DoctorAvatar from "./DoctorAvatar";
import DoctorCTA from "./DoctorCTA";
import { slugify } from "../../utils/slugify";
import { site } from "../../data/site";

const tabs = [
  { key: "overview", label: "Overview" },
  { key: "experience", label: "Experience & training" },
  { key: "reviews", label: "Patient reviews" },
  { key: "availability", label: "Availability" },
];

export default function DoctorProfile() {
  const { slug } = useParams();
  const doctor = doctorsData.find((item) => slugify(item.name) === slug);
  const [activeTab, setActiveTab] = useState("overview");

  if (!doctor) {
    return (
      <main className="bg-slate-50">
        <section className="section">
          <div className="container-page">
            <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-card">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-800">
                <Stethoscope className="h-6 w-6" />
              </span>
              <h1 className="mt-4 font-display text-2xl font-bold text-slate-950">
                We could not find that profile
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                The clinician may have moved to a different service, or the link
                may be out of date. Our full team is listed on the team page.
              </p>
              <Link to="/doctors" className="btn-primary mt-6">
                <ArrowLeft className="h-4 w-4" />
                Back to our team
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const firstName = doctor.name.replace(/^Dr\.?\s*/i, "").split(" ")[0];
  const related = doctorsData
    .filter((item) => item.name !== doctor.name)
    .slice(0, 3);

  const reviews = [
    {
      name: "Mary Nafula",
      location: "Marachi, Busia County",
      stars: 5,
      text: `${firstName} explained my results clearly and gave me a plan I could actually follow at home. I did not feel rushed.`,
    },
    {
      name: "Peter Wanyonyi",
      location: "Malaba, Busia County",
      stars: 5,
      text: `The clinic started on time and ${firstName} answered every question. The front desk was also helpful with my insurance papers.`,
    },
    {
      name: "Grace Ochieng",
      location: "Nambale, Busia County",
      stars: 4,
      text: `A caring clinician. I appreciated being told honestly what could be handled here and what needed a referral.`,
    },
  ];

  return (
    <main className="bg-slate-50">
      <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-primary-50/80 via-white to-slate-50">
        <div className="pointer-events-none absolute -right-24 -top-20 h-72 w-72 rounded-full bg-secondary-200/40 blur-3xl" />
        <div className="container-page relative py-10 sm:py-12">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500"
          >
            <Link to="/" className="transition hover:text-primary-800">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <Link to="/doctors" className="transition hover:text-primary-800">
              Our team
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="font-medium text-slate-700">{doctor.name}</span>
          </nav>

          <div className="mt-6 grid gap-8 lg:grid-cols-[300px_1fr] lg:items-start lg:gap-10">
            <div className="relative mx-auto w-full max-w-[300px]">
              <div className="overflow-hidden rounded-[1.75rem] border-[6px] border-white bg-slate-100 shadow-card">
                <DoctorAvatar
                  doctor={doctor}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 shadow-card ring-1 ring-slate-100">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span className="text-sm font-bold text-slate-900">
                  {doctor.rating}
                </span>
                <span className="text-xs text-slate-400">
                  ({doctor.reviewCount} reviews)
                </span>
              </div>
            </div>

            <div>
              <span className="eyebrow">{doctor.department}</span>
              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                {doctor.name}
              </h1>
              <p className="mt-1.5 text-base font-semibold text-primary-800">
                {doctor.specialty}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                {firstName} sees patients at GoodHope Hospital in{" "}
                {doctor.department.toLowerCase()}. Consultations are unhurried,
                explanations are clear, and every plan is discussed with you
                before you leave.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {doctor.focus.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm ring-1 ring-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <dl className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
                  <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-400">
                    <Award className="h-3.5 w-3.5 text-primary-700" />
                    Experience
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-slate-900">
                    {doctor.experience}
                  </dd>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
                  <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-400">
                    <Languages className="h-3.5 w-3.5 text-primary-700" />
                    Languages
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-slate-900">
                    {doctor.languages.join(", ")}
                  </dd>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
                  <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-primary-700" />
                    Clinic
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-slate-900">
                    {doctor.room}
                  </dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-col gap-2 sm:flex-row">
                <Link
                  to={`/book?doctor=${encodeURIComponent(
                    doctor.name
                  )}&department=${encodeURIComponent(doctor.department)}`}
                  className="btn-primary"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Book with {firstName}
                </Link>
                <a href={site.phoneHref} className="btn-secondary">
                  <PhoneCall className="h-4 w-4" />
                  Call {site.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="section bg-white">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          <div>
            <div
              role="tablist"
              aria-label="Clinician profile sections"
              className="flex gap-1 overflow-x-auto border-b border-slate-200 no-scrollbar"
            >
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`shrink-0 border-b-2 px-3.5 py-3 text-xs font-semibold transition sm:text-sm ${
                    activeTab === tab.key
                      ? "border-primary-900 text-primary-900"
                      : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="py-7">
              {activeTab === "overview" && (
                <div className="animate-fade-up">
                  <h2 className="font-display text-2xl font-bold text-slate-950">
                    About {firstName}
                  </h2>
                  <p className="mt-3 leading-relaxed text-slate-600">
                    {doctor.bio}
                  </p>

                  <h3 className="mt-8 font-display text-lg font-bold text-slate-950">
                    Clinical focus
                  </h3>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {doctor.focus.map((item) => (
                      <div
                        key={item}
                        className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4"
                      >
                        <CheckCircle2 className="h-4 w-4 text-highlight" />
                        <p className="mt-2 text-sm font-semibold text-slate-800">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>

                  <h3 className="mt-8 font-display text-lg font-bold text-slate-950">
                    Qualifications
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {doctor.qualifications.map((qualification) => (
                      <li
                        key={qualification}
                        className="flex items-start gap-2.5 text-sm text-slate-600"
                      >
                        <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-primary-700" />
                        {qualification}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 rounded-2xl bg-primary-50/70 p-5">
                    <Quote className="h-5 w-5 text-primary-300" />
                    <p className="mt-2 font-display text-base font-semibold leading-relaxed text-primary-950">
                      &ldquo;My job is not just to prescribe. It is to make sure
                      you understand what is happening, and what happens
                      next.&rdquo;
                    </p>
                    <p className="mt-2 text-xs font-medium uppercase tracking-wide text-primary-700">
                      {doctor.name}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === "experience" && (
                <div className="animate-fade-up">
                  <h2 className="font-display text-2xl font-bold text-slate-950">
                    Experience &amp; training
                  </h2>
                  <p className="mt-2 text-sm text-slate-500">
                    {doctor.experience} of clinical experience · Registered in
                    Kenya
                  </p>

                  <ol className="mt-6 space-y-4">
                    {doctor.education.map((entry) => (
                      <li
                        key={`${entry.year}-${entry.title}`}
                        className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-900 text-[10px] font-bold text-white">
                          {entry.year}
                        </span>
                        <div>
                          <h3 className="text-sm font-bold text-slate-900">
                            {entry.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {entry.place}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>

                  <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                      <Award className="h-4 w-4 text-primary-700" />
                      Professional registration
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {doctor.name} is registered with the relevant Kenyan
                      professional council and practises within GoodHope
                      Hospital&apos;s clinical scope. Complex cases are discussed
                      with colleagues or referred appropriately.
                    </p>
                  </div>
                </div>
              )}


              {activeTab === "reviews" && (
                <div className="animate-fade-up">
                  <h2 className="font-display text-2xl font-bold text-slate-950">
                    Patient reviews
                  </h2>

                  <div className="mt-5 flex flex-wrap items-center gap-5 rounded-2xl bg-slate-50 p-5">
                    <div>
                      <p className="font-display text-4xl font-extrabold text-slate-950">
                        {doctor.rating}
                      </p>
                      <div className="mt-1 flex gap-0.5">
                        {[0, 1, 2, 3, 4].map((star) => (
                          <Star
                            key={star}
                            className={`h-4 w-4 ${
                              star < Math.floor(doctor.rating)
                                ? "fill-amber-400 text-amber-400"
                                : "text-slate-300"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="h-10 w-px bg-slate-200" />
                    <p className="text-sm text-slate-600">
                      Based on {doctor.reviewCount} patient reviews collected
                      after visits at GoodHope Hospital, Busia.
                    </p>
                  </div>

                  <div className="mt-5 space-y-4">
                    {reviews.map((review) => (
                      <figure
                        key={review.name}
                        className="rounded-2xl border border-slate-200 p-5"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <p className="text-sm font-bold text-slate-900">
                              {review.name}
                            </p>
                            <p className="text-xs text-slate-500">
                              {review.location}
                            </p>
                          </div>
                          <div className="flex gap-0.5">
                            {[0, 1, 2, 3, 4].map((star) => (
                              <Star
                                key={star}
                                className={`h-3.5 w-3.5 ${
                                  star < review.stars
                                    ? "fill-amber-400 text-amber-400"
                                    : "text-slate-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <blockquote className="mt-3 text-sm leading-relaxed text-slate-600">
                          &ldquo;{review.text}&rdquo;
                        </blockquote>
                      </figure>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "availability" && (
                <div className="animate-fade-up">
                  <h2 className="font-display text-2xl font-bold text-slate-950">
                    Availability
                  </h2>
                  <p className="mt-2 text-sm text-slate-500">
                    Clinic times can change when {firstName} is called to an
                    emergency. Calling ahead is always a good idea.
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                      <p className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                        <Clock className="h-4 w-4 text-primary-700" />
                        Clinic hours
                      </p>
                      <p className="mt-1.5 text-sm text-slate-600">
                        {doctor.availability}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                      <p className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                        <MapPin className="h-4 w-4 text-primary-700" />
                        Where to find {firstName}
                      </p>
                      <p className="mt-1.5 text-sm text-slate-600">
                        {doctor.room}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 rounded-2xl border border-primary-100 bg-primary-50/60 p-5">
                    <p className="text-sm font-semibold text-primary-950">
                      Walk-ins are welcome, but booked patients are seen first.
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      Use the button below to request a slot. Our front desk will
                      confirm the time by phone or WhatsApp.
                    </p>
                    <Link
                      to={`/book?doctor=${encodeURIComponent(doctor.name)}`}
                      className="btn-primary mt-4"
                    >
                      <CalendarCheck className="h-4 w-4" />
                      Request an appointment
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>


          <aside className="space-y-4 lg:sticky lg:top-28 lg:h-fit">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card">
              <h2 className="font-display text-base font-bold text-slate-950">
                Book with {firstName}
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary-700" />
                  {doctor.availability}
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-700" />
                  {doctor.room}
                </li>
                <li className="flex items-start gap-2.5">
                  <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-primary-700" />
                  <a href={site.phoneHref} className="hover:text-primary-800">
                    {site.phoneDisplay}
                  </a>
                </li>
              </ul>
              <Link
                to={`/book?doctor=${encodeURIComponent(doctor.name)}`}
                className="btn-primary mt-4 w-full !px-4"
              >
                <CalendarCheck className="h-4 w-4" />
                Book appointment
              </Link>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary mt-2 w-full !px-4"
              >
                Ask on WhatsApp
              </a>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5">
              <h2 className="font-display text-base font-bold text-slate-950">
                Other clinicians
              </h2>
              <ul className="mt-3 space-y-2">
                {related.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={`/doctors/${slugify(item.name)}`}
                      className="group flex items-center gap-3 rounded-xl p-2 transition hover:bg-slate-50"
                    >
                      <DoctorAvatar
                        doctor={item}
                        className="h-10 w-10 rounded-full object-cover"
                        fallbackClassName="text-xs"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-xs font-bold text-slate-900 group-hover:text-primary-800">
                          {item.name}
                        </span>
                        <span className="block truncate text-[11px] text-slate-500">
                          {item.specialty}
                        </span>
                      </span>
                      <ChevronRight className="h-4 w-4 shrink-0 text-slate-300" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link to="/doctors" className="link-arrow mt-5">
                View all team
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-3xl border border-primary-100 bg-primary-50/60 p-5">
              <p className="text-xs font-bold uppercase tracking-wide text-primary-800">
                Need urgent care?
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Our emergency line is answered 24 hours a day, every day.
              </p>
              <a
                href={site.emergencyHref}
                className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-red-600"
              >
                <PhoneCall className="h-4 w-4" />
                {site.emergencyDisplay}
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="pb-16 sm:pb-20">
        <div className="container-page">
          <DoctorCTA />
        </div>
      </section>
    </main>
  );
}

