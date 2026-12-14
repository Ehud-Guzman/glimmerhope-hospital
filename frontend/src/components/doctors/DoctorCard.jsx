import { Link } from "react-router-dom";
import { ArrowUpRight, Star } from "lucide-react";
import { slugify } from "../../utils/slugify";
import DoctorAvatar from "./DoctorAvatar";

export default function DoctorCard({ doctor }) {
  const slug = slugify(doctor.name);

  return (
    <Link
      to={`/doctors/${slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-card"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
        <DoctorAvatar
          doctor={doctor}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-primary-800 shadow-sm backdrop-blur">
          {doctor.department}
        </span>

        <div className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-2 text-white">
          <div>
            <p className="font-display text-base font-bold leading-tight">
              {doctor.name}
            </p>
            <p className="mt-0.5 text-xs text-white/80">{doctor.specialty}</p>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-white/15 px-2 py-1 text-[11px] font-semibold backdrop-blur">
            <Star className="h-3 w-3 fill-amber-300 text-amber-300" />
            {doctor.rating}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-4 py-3.5">
        <span className="text-xs text-slate-500">
          {doctor.experience} experience
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-bold text-primary-800">
          View profile
          <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
