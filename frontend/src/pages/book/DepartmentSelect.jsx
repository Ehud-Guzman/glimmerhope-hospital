// src/pages/book/DepartmentSelect.jsx
import { services } from "../../data/servicesData";

export default function DepartmentSelect({ value, onChange }) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="input"
      required
    >
      <option value="">Select a service</option>
      {services.map((service) => (
        <option key={service.slug} value={service.name}>
          {service.name}
        </option>
      ))}
    </select>
  );
}

