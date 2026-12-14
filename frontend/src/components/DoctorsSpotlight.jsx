import { Link } from "react-router-dom";
import { ArrowRight, CalendarCheck, Users } from "lucide-react";
import doctorsData from "./doctors/doctorsData";
import DoctorCard from "./doctors/DoctorCard";

const featuredDoctors = doctorsData.filter((doctor) => doctor.featured).slice(0, 4);

export default function DoctorsSpotlight() {
  return (
    <section className="section bg-slate-50">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">
              <Users className="h-3.5 w-3.5" />
              Our clinical team
            </span>
            <h2 className="section-title mt-4">
              People who know Busia.
              <span className="block text-primary-900">And know medicine.</span>
            </h2>
            <p className="section-lead">
              Qualified in Kenya, experienced across the region, and rooted in
              this community. Meet the clinicians who will look after you and
              your family.
            </p>
          </div>
          <Link to="/doctors" className="link-arrow shrink-0">
            Meet the full team
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredDoctors.map((doctor) => (
            <DoctorCard key={doctor.name} doctor={doctor} />
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-5 sm:flex-row sm:items-center">
          <p className="text-sm text-slate-600">
            <span className="font-semibold text-slate-900">
              Not sure who to see?
            </span>{" "}
            Book an outpatient consultation and our team will guide you to the
            right clinician — or the right specialist.
          </p>
          <Link to="/book" className="btn-primary shrink-0 !px-5 !py-2.5">
            <CalendarCheck className="h-4 w-4" />
            Book a visit
          </Link>
        </div>
      </div>
    </section>
  );
}
