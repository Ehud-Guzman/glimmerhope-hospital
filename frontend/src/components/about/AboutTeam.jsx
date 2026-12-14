import { Link } from "react-router-dom";
import { ArrowRight, Users } from "lucide-react";
import DoctorCard from "../doctors/DoctorCard";
import doctorsData from "../doctors/doctorsData";

const team = doctorsData.filter((doctor) => doctor.featured).slice(0, 4);

export default function AboutTeam() {
  return (
    <section className="section bg-slate-50">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">
              <Users className="h-3.5 w-3.5" />
              Our people
            </span>
            <h2 className="section-title mt-4">
              The team behind the care.
            </h2>
            <p className="section-lead">
              Doctors, clinical officers, nurses, pharmacists, laboratory staff
              and physiotherapists — most of whom live and raise families in
              Busia County.
            </p>
          </div>
          <Link to="/doctors" className="link-arrow shrink-0">
            Meet the full team
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((doctor) => (
            <DoctorCard key={doctor.name} doctor={doctor} />
          ))}
        </div>
      </div>
    </section>
  );
}
