import { useState } from "react";

/**
 * Doctor image with a graceful initials fallback when a photo is missing
 * or fails to load. Pass sizing/rounding through className.
 */
export default function DoctorAvatar({
  doctor,
  className = "",
  imgClassName = "",
  fallbackClassName = "text-3xl",
}) {
  const [failed, setFailed] = useState(false);

  const initials = doctor.name
    .replace(/^Dr\.?\s*/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  if (!doctor.image || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-primary-100 via-primary-50 to-secondary-100 font-display font-extrabold text-primary-800 ${className}`}
        aria-hidden="true"
      >
        <span className={fallbackClassName}>{initials}</span>
      </div>
    );
  }

  return (
    <img
      src={doctor.image}
      alt={doctor.name}
      onError={() => setFailed(true)}
      loading="lazy"
      className={`${className} ${imgClassName}`}
    />
  );
}
