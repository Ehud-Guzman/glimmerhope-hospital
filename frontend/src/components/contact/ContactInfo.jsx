import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { site } from "../../data/site";

const items = [
  {
    icon: PhoneCall,
    label: "Call the hospital",
    value: site.phoneDisplay,
    note: "Mon – Sat · 8:00 AM – 6:00 PM",
    href: site.phoneHref,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with our front desk",
    note: "Directions, hours & quick questions",
    href: site.whatsappHref,
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: site.email,
    note: "We reply within one working day",
    href: `mailto:${site.email}`,
  },
  {
    icon: MapPin,
    label: "Visit us",
    value: site.address.line1,
    note: site.address.line2,
    href: site.mapLink,
    external: true,
  },
];

export default function ContactInfo() {
  return (
    <div className="space-y-5">
      <div>
        <span className="eyebrow">Contact details</span>
        <h2 className="mt-4 font-display text-2xl font-bold text-slate-950">
          Several ways to reach us.
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Choose whichever is easiest for you. For urgent medical problems,
          please call rather than email.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {items.map(({ icon: Icon, label, value, note, href, external }) => (
          <a
            key={label}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="group rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-card"
          >
            <span className="icon-badge transition group-hover:bg-primary group-hover:text-white">
              <Icon className="h-4 w-4" />
            </span>
            <p className="mt-3 text-[11px] font-bold uppercase tracking-wide text-slate-400">
              {label}
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">{value}</p>
            <p className="mt-0.5 text-xs text-slate-500">{note}</p>
          </a>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-primary-700" />
          <h3 className="text-sm font-bold text-slate-900">Opening hours</h3>
        </div>
        <ul className="mt-3 space-y-2">
          {site.hours.map((entry) => (
            <li
              key={entry.label}
              className="flex flex-col gap-0.5 border-b border-slate-100 pb-2 text-sm last:border-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="text-slate-600">{entry.label}</span>
              <span
                className={`font-semibold ${
                  entry.label.includes("Emergency")
                    ? "text-red-600"
                    : "text-slate-900"
                }`}
              >
                {entry.value}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl bg-slate-950 p-5 text-white">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-secondary-300" />
          <div>
            <p className="text-sm font-semibold">SHA & insurance assistance</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Bring your ID and cover details. Our billing desk will confirm what
              is covered before treatment begins. We accept M-PESA, cash and
              card.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
