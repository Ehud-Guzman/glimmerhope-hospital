import { useState } from "react";
import { CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { site } from "../../data/site";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  subject: "General enquiry",
  message: "",
};

const subjects = [
  "General enquiry",
  "Appointment or booking",
  "Specialist consultancy",
  "Laboratory or results",
  "Billing & insurance",
  "Feedback or complaint",
];

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const update = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (!form.name.trim() || !form.message.trim()) {
      setError("Please add your name and a short message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address so we can reply.");
      return;
    }

    const subject = `Website enquiry — ${form.subject}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || "Not provided"}`,
      "",
      form.message,
    ].join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-3xl border border-highlight/20 bg-white p-7 shadow-card sm:p-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-highlight/10 text-highlight">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-bold text-slate-950">
          Your message is ready to send.
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          We have opened your email app with the message addressed to{" "}
          <span className="font-semibold text-slate-900">{site.email}</span>.
          Press send there and our team will reply within one working day.
        </p>
        <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-500">
          Email app did not open? Send the same message through WhatsApp or call
          the front desk — we are happy to help either way.
        </div>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <MessageCircle className="h-4 w-4" />
            Send via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setForm(initialForm);
              setSent(false);
            }}
            className="btn-secondary"
          >
            Write another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8"
      noValidate
    >
      <div className="flex items-center gap-2">
        <Mail className="h-4 w-4 text-primary-700" />
        <h2 className="font-display text-xl font-bold text-slate-950">
          Send us a message
        </h2>
      </div>
      <p className="mt-1.5 text-sm text-slate-500">
        Fill in the form and we will get back to you. Fields marked * are
        required.
      </p>

      {error && (
        <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="label">
            Full name *
          </label>
          <input
            id="contact-name"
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
          <label htmlFor="contact-email" className="label">
            Email address *
          </label>
          <input
            id="contact-email"
            type="email"
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder="you@example.com"
            className="input"
            required
            autoComplete="email"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="label">
            Phone number
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={form.phone}
            onChange={(event) => update("phone", event.target.value)}
            placeholder="+254 7xx xxx xxx"
            className="input"
            autoComplete="tel"
          />
        </div>
        <div>
          <label htmlFor="contact-subject" className="label">
            What is this about?
          </label>
          <select
            id="contact-subject"
            value={form.subject}
            onChange={(event) => update("subject", event.target.value)}
            className="input"
          >
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-message" className="label">
          Your message *
        </label>
        <textarea
          id="contact-message"
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
          rows={5}
          placeholder="Tell us how we can help. Please do not include sensitive medical details in this form."
          className="input resize-y"
          required
        />
      </div>

      <button type="submit" className="btn-primary mt-5 w-full">
        <Send className="h-4 w-4" />
        Send message
      </button>

      <p className="mt-3 text-center text-[11px] leading-relaxed text-slate-400">
        This form opens your email app so your message goes directly to our
        front desk. For medical emergencies, please call{" "}
        <a href={site.emergencyHref} className="font-semibold text-red-600">
          {site.emergencyDisplay}
        </a>
        .
      </p>
    </form>
  );
}

