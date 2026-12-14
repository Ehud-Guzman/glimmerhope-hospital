import { services } from "../../data/servicesData";

export default function DoctorDepartmentNav({ onFilter, active = "" }) {
  const options = services.map((service) => service.name);

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onFilter("")}
        className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
          active === ""
            ? "bg-primary-900 text-white shadow-soft"
            : "border border-slate-200 bg-white text-slate-600 hover:border-primary-200 hover:text-primary-800"
        }`}
      >
        All clinicians
      </button>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onFilter(option)}
          className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
            active === option
              ? "bg-primary-900 text-white shadow-soft"
              : "border border-slate-200 bg-white text-slate-600 hover:border-primary-200 hover:text-primary-800"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
