import { Link } from "react-router-dom";
import { CalendarCheck, PhoneCall } from "lucide-react";
import { site } from "../../data/site";

export default function DoctorCTA() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 px-6 py-10 text-white sm:px-10">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-40" />
      <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            Ready to see someone?
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-primary-100">
            Book an outpatient visit and we will match you with the right
            clinician. If you need a specialist, our consultancy desk will guide
            you.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
          <Link to="/book" className="btn-light">
            <CalendarCheck className="h-4 w-4" />
            Book a visit
          </Link>
          <a href={site.phoneHref} className="btn-outline-light">
            <PhoneCall className="h-4 w-4" />
            Call us
          </a>
        </div>
      </div>
    </div>
  );
}
