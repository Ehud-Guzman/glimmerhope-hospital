// src/pages/book/AppointmentForm.jsx
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  CalendarCheck,
  CheckCircle2,
  Loader2,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import DepartmentSelect from "./DepartmentSelect";
import DoctorSelect from "./DoctorSelect";
import doctorsData from "../../components/doctors/doctorsData";
import { createAppointment } from "../../utils/api";
import { site } from "../../data/site";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  department: "",
  doctor: "",
  datetime: "",
  notes: "",
};

function formatAppointmentDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date to be confirmed";
  return date.toLocaleString("en-KE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function AppointmentForm() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(() => {
    const requestedService =
      searchParams.get("service") || searchParams.get("department") || "";
    const requestedDoctor = searchParams.get("doctor") || "";
    const matchedDoctor = doctorsData.find(
      (doctor) => doctor.name === requestedDoctor
    );

    return {
      ...initialForm,
      department: requestedService || matchedDoctor?.department || "",
      doctor: requestedDoctor,
    };
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  const update = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.department ||
      !form.doctor ||
      !form.datetime
    ) {
      setError("Please complete all required fields, including a preferred date and time.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await createAppointment({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        department: form.department,
        doctor: form.doctor,
        datetime: form.datetime,
        notes: form.notes.trim(),
      });

      setConfirmation({
        appointment: response.appointment || { ...form },
        demo: Boolean(response.demo),
      });
      setForm(initialForm);
    } catch (submitError) {
      setError(
        submitError.message ||
          "We could not submit your request. Please call the hospital instead."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (confirmation) {
    const { appointment, demo } = confirmation;
    const reference = String(appointment._id || "")
      .slice(-6)
      .toUpperCase();

    return (
      <div className="rounded-3xl border border-highlight/20 bg-white p-6 shadow-card sm:p-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-highlight/10 text-highlight">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-bold text-slate-950">
          Appointment request received
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Thank you, {appointment.name?.split(" ")[0] || "friend"}. Our front
          desk will confirm your slot by phone or WhatsApp.
          {reference && (
            <>
              {" "}
              Your reference is{" "}
              <span className="font-semibold text-slate-900">{reference}</span>.
            </>
          )}
        </p>

        <dl className="mt-5 space-y-3 rounded-2xl bg-slate-50 p-4 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-slate-500">Service</dt>
            <dd className="text-right font-semibold text-slate-900">
              {appointment.department}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-slate-500">Clinician</dt>
            <dd className="text-right font-semibold text-slate-900">
              {appointment.doctor}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-slate-500">Preferred time</dt>
            <dd className="text-right font-semibold text-slate-900">
              {formatAppointmentDate(appointment.datetime)}
            </dd>
          </div>
        </dl>

        {demo ? (
          <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-800">
            This demo is not connected to a live hospital database right now, so
            the request is saved on this device only. In production it would go
            straight to the hospital&apos;s appointment dashboard.
          </p>
        ) : (
          <p className="mt-4 rounded-xl border border-primary-100 bg-primary-50 px-4 py-3 text-xs leading-relaxed text-primary-900">
            Your request is in the hospital&apos;s appointment dashboard. If you
            do not hear from us within one working day, please call{" "}
            {site.phoneDisplay}.
          </p>
        )}

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => setConfirmation(null)}
            className="btn-primary"
          >
            Book another visit
          </button>
          <a href={site.phoneHref} className="btn-secondary">
            <PhoneCall className="h-4 w-4" />
            Call the hospital
          </a>
        </div>
        <Link
          to="/"
          className="mt-4 inline-block text-xs font-semibold text-slate-500 hover:text-primary-800"
        >
          Back to homepage
        </Link>
      </div>
    );
  }


  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8"
    >
      <div className="flex items-center gap-2">
        <CalendarCheck className="h-5 w-5 text-primary-700" />
        <h2 className="font-display text-xl font-bold text-slate-950">
          Request an appointment
        </h2>
      </div>
      <p className="mt-1.5 text-sm text-slate-500">
        Clinics run Monday to Saturday. We will confirm the exact time with you.
      </p>

      {error && (
        <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <fieldset className="mt-6">
        <legend className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
          1 · Your details
        </legend>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="booking-name" className="label">
              Full name *
            </label>
            <input
              id="booking-name"
              type="text"
              value={form.name}
              onChange={(event) => update("name", event.target.value)}
              placeholder="e.g. Mary Nafula"
              className="input"
              required
              autoComplete="name"
            />
          </div>
          <div>
            <label htmlFor="booking-phone" className="label">
              Phone number *
            </label>
            <input
              id="booking-phone"
              type="tel"
              value={form.phone}
              onChange={(event) => update("phone", event.target.value)}
              placeholder="+254 7xx xxx xxx"
              className="input"
              required
              autoComplete="tel"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="booking-email" className="label">
              Email address *
            </label>
            <input
              id="booking-email"
              type="email"
              value={form.email}
              onChange={(event) => update("email", event.target.value)}
              placeholder="you@example.com"
              className="input"
              required
              autoComplete="email"
            />
          </div>
        </div>
      </fieldset>

      <fieldset className="mt-7">
        <legend className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
          2 · Visit details
        </legend>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div>
            <span className="label">Service *</span>
            <DepartmentSelect
              value={form.department}
              onChange={(value) => update("department", value)}
            />
          </div>
          <div>
            <span className="label">Clinician *</span>
            <DoctorSelect
              department={form.department}
              value={form.doctor}
              onChange={(value) => update("doctor", value)}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="booking-date" className="label">
              Preferred date &amp; time *
            </label>
            <DatePicker
              id="booking-date"
              selected={form.datetime ? new Date(form.datetime) : null}
              onChange={(date) =>
                update("datetime", date ? date.toISOString() : "")
              }
              showTimeSelect
              timeIntervals={30}
              minDate={new Date()}
              maxDate={new Date(Date.now() + 60 * 24 * 60 * 60 * 1000)}
              minTime={new Date(0, 0, 0, 8, 0)}
              maxTime={new Date(0, 0, 0, 18, 0)}
              filterDate={(date) => date.getDay() !== 0}
              placeholderText="Choose a weekday and time"
              dateFormat="EEE, d MMM yyyy · h:mm aa"
              wrapperClassName="w-full"
              className="input"
              required
            />
            <p className="mt-1.5 text-xs text-slate-400">
              Sunday clinics are for emergencies only. Online booking is for
              Monday to Saturday.
            </p>
          </div>
        </div>
      </fieldset>


      <fieldset className="mt-7">
        <legend className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
          3 · Anything we should know?
        </legend>
        <div className="mt-3">
          <label htmlFor="booking-notes" className="label">
            Reason for visit{" "}
            <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <textarea
            id="booking-notes"
            value={form.notes}
            onChange={(event) => update("notes", event.target.value)}
            rows={3}
            placeholder="Briefly describe the problem. Please do not include sensitive details you would prefer to share in person."
            className="input resize-y"
          />
        </div>
      </fieldset>

      <button type="submit" disabled={isSubmitting} className="btn-primary mt-6 w-full">
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending request…
          </>
        ) : (
          <>
            <CalendarCheck className="h-4 w-4" />
            Request appointment
          </>
        )}
      </button>

      <div className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-slate-400">
        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-highlight" />
        <p>
          Your details are used only to arrange this visit. For urgent problems,
          call{" "}
          <a href={site.emergencyHref} className="font-semibold text-red-600">
            {site.emergencyDisplay}
          </a>{" "}
          instead of waiting for a booking confirmation.
        </p>
      </div>

      <a
        href={site.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-primary-200 hover:text-primary-800"
      >
        <MessageCircle className="h-3.5 w-3.5" />
        Prefer WhatsApp? Message our front desk
      </a>
    </form>
  );
}

