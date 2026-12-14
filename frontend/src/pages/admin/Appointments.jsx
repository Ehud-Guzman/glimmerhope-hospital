import { useEffect, useState } from "react";
import AppointmentsFilters from "../admin/components/AppointmentsFilters";
import AppointmentsTable from "../admin/components/AppointmentsTable";
import { listAppointments } from "../../utils/api";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [demoMode, setDemoMode] = useState(false);

  // Filters state
  const [statusFilter, setStatusFilter] = useState("all");
  const [doctorFilter, setDoctorFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  // Advanced filters
  const [selectedDoctors, setSelectedDoctors] = useState([]);
  const [dateRange, setDateRange] = useState({ start: null, end: null });

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedQuery(searchQuery), 400);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  // Fetch appointments (falls back to locally saved demo requests if offline)
  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const { appointments: data, demo } = await listAppointments({
        status: statusFilter,
        doctor: doctorFilter,
        q: debouncedQuery.trim(),
        doctors: selectedDoctors.join(","),
        start: dateRange.start || "",
        end: dateRange.end || "",
      });
      setAppointments(data);
      setDemoMode(demo);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter, doctorFilter, debouncedQuery, selectedDoctors, dateRange.start, dateRange.end]);

  return (
    <div className="overflow-x-auto p-6">
      {demoMode && (
        <div className="mb-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-800">
          <span className="font-bold">Demo mode:</span>
          <span>
            The hospital API is not reachable, so this table is showing requests
            saved in this browser. In production these come from the live
            appointment database.
          </span>
        </div>
      )}

      <AppointmentsFilters
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        doctorFilter={doctorFilter}
        setDoctorFilter={setDoctorFilter}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        appointments={appointments}
        // Advanced filters
        selectedDoctors={selectedDoctors}
        setSelectedDoctors={setSelectedDoctors}
        dateRange={dateRange}
        setDateRange={setDateRange}
        fetchAppointments={fetchAppointments}
      />

      {loading ? (
        <p className="text-center py-10">Loading appointments...</p>
      ) : !appointments.length ? (
        <p className="text-center py-10 text-gray-500">No appointments found.</p>
      ) : (
        <AppointmentsTable
          appointments={appointments}
          setAppointments={setAppointments}
          searchQuery={debouncedQuery}
        />
      )}
    </div>
  );
}

