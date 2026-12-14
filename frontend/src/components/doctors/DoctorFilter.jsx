import { Search, SlidersHorizontal, X } from "lucide-react";
import { services } from "../../data/servicesData";

export default function DoctorFilter({
  onFilterChange,
  department = "",
  query = "",
}) {
  const notify = (nextQuery, nextDepartment) => {
    onFilterChange?.({ query: nextQuery, department: nextDepartment });
  };

  return (
    <div className="grid gap-3 sm:grid-cols-[1.4fr_1fr]">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(event) => notify(event.target.value, department)}
          placeholder="Search by name or specialty…"
          aria-label="Search clinicians"
          className="input pl-11"
        />
        {query && (
          <button
            type="button"
            onClick={() => notify("", department)}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div className="relative">
        <SlidersHorizontal className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <select
          value={department}
          onChange={(event) => notify(query, event.target.value)}
          aria-label="Filter by service"
          className="input appearance-none pl-11 pr-10"
        >
          <option value="">All services</option>
          {services.map((service) => (
            <option key={service.slug} value={service.name}>
              {service.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

