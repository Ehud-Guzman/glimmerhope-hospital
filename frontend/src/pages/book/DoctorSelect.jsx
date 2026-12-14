import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import doctorsData from "../../components/doctors/doctorsData";
import DoctorAvatar from "../../components/doctors/DoctorAvatar";

const ANY_DOCTOR = "Any available clinician";

export default function DoctorSelect({ department, value, onChange }) {
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const list = department
      ? doctorsData.filter((doctor) => doctor.department === department)
      : [];
    setFilteredDoctors(list);

    // Clear a previously chosen doctor when the service changes.
    if (value && value !== ANY_DOCTOR && !list.some((doc) => doc.name === value)) {
      onChange("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [department]);

  const handleSelect = (doctorName) => {
    onChange(doctorName);
    setIsOpen(false);
  };

  return (
    <div className="relative w-full">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        disabled={!department}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className="input flex items-center justify-between gap-2 text-left disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
      >
        <span className={value ? "text-slate-700" : "text-slate-400"}>
          {value || (department ? "Select a clinician" : "Choose a service first")}
        </span>
        <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
      </button>

      {isOpen && department && (
        <ul
          role="listbox"
          className="absolute z-50 mt-1 max-h-64 w-full overflow-auto rounded-2xl border border-slate-200 bg-white p-1.5 shadow-card"
        >
          <li>
            <button
              type="button"
              onClick={() => handleSelect(ANY_DOCTOR)}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-primary-50"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-xs font-bold text-primary-800">
                Any
              </span>
              <span>
                <span className="block text-sm font-semibold text-slate-800">
                  {ANY_DOCTOR}
                </span>
                <span className="block text-xs text-slate-500">
                  We will match you to the next available clinician
                </span>
              </span>
            </button>
          </li>

          {filteredDoctors.map((doctor) => (
            <li key={doctor.name}>
              <button
                type="button"
                onClick={() => handleSelect(doctor.name)}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-primary-50"
              >
                <DoctorAvatar
                  doctor={doctor}
                  className="h-10 w-10 shrink-0 rounded-full object-cover"
                  fallbackClassName="text-xs"
                />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-slate-800">
                    {doctor.name}
                  </span>
                  <span className="block truncate text-xs text-slate-500">
                    {doctor.specialty}
                  </span>
                </span>
              </button>
            </li>
          ))}

          {filteredDoctors.length === 0 && (
            <li className="px-3 py-3 text-xs text-slate-500">
              No named clinicians listed for this service. Choose “{ANY_DOCTOR}”
              and our team will assign the right person.
            </li>
          )}
        </ul>
      )}
    </div>
  );
}

