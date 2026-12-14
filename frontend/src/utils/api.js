// Shared API helper.
// Uses VITE_API_URL when provided; falls back to localhost for local development.
// If the API cannot be reached, appointments are kept in localStorage so the
// portfolio demo (booking + admin dashboard) still works end-to-end.

export const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:8080"
).replace(/\/+$/, "");

const DEMO_STORAGE_KEY = "stirling-demo-appointments";

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

function isNetworkError(error) {
  return (
    error instanceof TypeError ||
    error?.name === "AbortError" ||
    error?.name === "NetworkError"
  );
}

export async function request(path, options = {}, timeout = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(`${API_URL}${path}`, {
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
      ...options,
      signal: controller.signal,
    });

    const contentType = response.headers.get("content-type") || "";
    const payload = contentType.includes("application/json")
      ? await response.json()
      : null;

    if (!response.ok) {
      throw new ApiError(
        payload?.message || payload?.error || `Request failed (${response.status})`,
        response.status
      );
    }

    return payload;
  } finally {
    clearTimeout(timer);
  }
}

/* ------------------------------------------------------------------ */
/* Demo appointment store (used only when the API is unreachable)      */
/* ------------------------------------------------------------------ */

export function readDemoAppointments() {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeDemoAppointments(appointments) {
  try {
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(appointments));
  } catch {
    // Storage can be unavailable in private mode — the UI still reports success.
  }
}

function saveDemoAppointment(payload) {
  const appointment = {
    _id: `demo-${Date.now()}`,
    name: payload.name,
    email: payload.email,
    phone: payload.phone || "",
    department: payload.department,
    doctor: payload.doctor,
    datetime: payload.datetime,
    notes: payload.notes || "",
    status: "pending",
    createdAt: new Date().toISOString(),
    demo: true,
  };

  const existing = readDemoAppointments();
  writeDemoAppointments([appointment, ...existing]);
  return appointment;
}

/* ------------------------------------------------------------------ */
/* Appointment API with graceful demo fallback                         */
/* ------------------------------------------------------------------ */

export async function createAppointment(payload) {
  try {
    const data = await request("/api/appointments", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return { ...data, demo: false };
  } catch (error) {
    if (!isNetworkError(error)) throw error;
    return {
      success: true,
      demo: true,
      appointment: saveDemoAppointment(payload),
    };
  }
}

export async function listAppointments(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      query.append(key, value);
    }
  });
  const suffix = query.toString() ? `?${query.toString()}` : "";

  try {
    const data = await request(`/api/appointments${suffix}`);
    return {
      appointments: data?.appointments || data || [],
      demo: false,
    };
  } catch (error) {
    if (!isNetworkError(error)) throw error;
    let appointments = readDemoAppointments();

    if (params.status && params.status !== "all") {
      appointments = appointments.filter((a) => a.status === params.status);
    }
    if (params.doctor && params.doctor !== "all") {
      appointments = appointments.filter((a) => a.doctor === params.doctor);
    }
    if (params.q) {
      const needle = String(params.q).toLowerCase();
      appointments = appointments.filter(
        (a) =>
          a.name?.toLowerCase().includes(needle) ||
          a.email?.toLowerCase().includes(needle)
      );
    }

    return { appointments, demo: true };
  }
}

export async function updateAppointmentStatus(id, status) {
  if (String(id).startsWith("demo-")) {
    const appointments = readDemoAppointments().map((appointment) =>
      appointment._id === id ? { ...appointment, status } : appointment
    );
    writeDemoAppointments(appointments);
    return { success: true, demo: true };
  }

  try {
    return await request(`/api/appointments/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
  } catch (error) {
    if (!isNetworkError(error)) throw error;
    return { success: true, demo: true };
  }
}

export async function deleteAppointment(id) {
  if (String(id).startsWith("demo-")) {
    writeDemoAppointments(
      readDemoAppointments().filter((appointment) => appointment._id !== id)
    );
    return { success: true, demo: true };
  }

  try {
    return await request(`/api/appointments/${id}`, { method: "DELETE" });
  } catch (error) {
    if (!isNetworkError(error)) throw error;
    return { success: true, demo: true };
  }
}
