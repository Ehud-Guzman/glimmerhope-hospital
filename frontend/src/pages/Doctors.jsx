import { useMemo, useState } from "react";
import { Stethoscope, Users, X } from "lucide-react";
import PageHero from "../components/PageHero";
import DoctorFilter from "../components/doctors/DoctorFilter";
import DoctorDepartmentNav from "../components/doctors/DoctorDepartmentNav";
import DoctorsGrid from "../components/doctors/DoctorsGrid";
import DoctorTestimonials from "../components/doctors/DoctorTestimonials";
import DoctorCTA from "../components/doctors/DoctorCTA";
import doctorsData from "../components/doctors/doctorsData";
import { site } from "../data/site";

export default function Doctors() {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("");

  const filteredDoctors = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return doctorsData.filter((doctor) => {
      const matchesQuery =
        !needle ||
        doctor.name.toLowerCase().includes(needle) ||
        doctor.specialty.toLowerCase().includes(needle) ||
        doctor.focus.some((item) => item.toLowerCase().includes(needle));
      const matchesDepartment =
        !department || doctor.department === department;
      return matchesQuery && matchesDepartment;
    });
  }, [query, department]);

  const hasFilters = Boolean(query || department);

  const clearFilters = () => {
    setQuery("");
    setDepartment("");
  };

  return (
    <main className="bg-slate-50">
      <PageHero
        section="Our team"
        eyebrow={
          <>
            <Users className="h-3.5 w-3.5" />
            Clinicians & consultants
          </>
        }
        title="Experienced clinicians. Familiar faces."
        description="Qualified in Kenya, experienced across the region, and rooted in Busia. Meet the people who will look after you and your family."
      >
        <div className="flex flex-wrap gap-2 text-xs text-slate-600">
          <span className="rounded-full bg-white px-3.5 py-2 font-medium shadow-sm ring-1 ring-slate-200">
            {doctorsData.length} clinicians
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 font-medium shadow-sm ring-1 ring-slate-200">
            <Stethoscope className="h-3.5 w-3.5 text-primary-700" />
            Outpatient & specialist care
          </span>
          <a
            href={site.phoneHref}
            className="rounded-full bg-white px-3.5 py-2 font-semibold shadow-sm ring-1 ring-slate-200 transition hover:text-primary-800"
          >
            Call {site.phoneDisplay}
          </a>
        </div>
      </PageHero>

      <section className="section bg-white">
        <div className="container-page">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5">
            <DoctorFilter
              query={query}
              department={department}
              onFilterChange={({ query: nextQuery, department: nextDepartment }) => {
                setQuery(nextQuery);
                setDepartment(nextDepartment);
              }}
            />
          </div>

          <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <DoctorDepartmentNav onFilter={setDepartment} active={department} />
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-primary-800"
              >
                <X className="h-3.5 w-3.5" />
                Clear filters
              </button>
            )}
          </div>

          <p className="mt-8 text-sm text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-900">
              {filteredDoctors.length}
            </span>{" "}
            of {doctorsData.length} clinicians
            {department && (
              <>
                {" "}
                in <span className="font-medium text-slate-700">{department}</span>
              </>
            )}
          </p>

          <div className="mt-4">
            <DoctorsGrid doctors={filteredDoctors} />
          </div>
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container-page">
          <DoctorTestimonials />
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
