import { SearchX } from "lucide-react";
import DoctorCard from "./DoctorCard";
import doctorsData from "./doctorsData";

export default function DoctorsGrid({ doctors = doctorsData, showHeader = false }) {
  if (doctors.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
          <SearchX className="h-6 w-6" />
        </span>
        <p className="mt-4 font-display text-lg font-bold text-slate-900">
          No clinicians match those filters
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Try another service or clear the search. You can also call us and we
          will point you to the right person.
        </p>
      </div>
    );
  }

  return (
    <div>
      {showHeader && (
        <h2 className="mb-8 font-display text-2xl font-bold text-slate-950">
          Meet our clinicians
        </h2>
      )}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {doctors.map((doctor) => (
          <DoctorCard key={doctor.name} doctor={doctor} />
        ))}
      </div>
    </div>
  );
}
