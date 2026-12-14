// Central brand + contact details for GoodHope Hospital, Busia.
// Update this file when the client supplies real phone numbers, email or socials.

export const site = {
  name: "GoodHope Hospital",
  shortName: "GoodHope",
  descriptor: "Hospital & Specialist Consultancy",
  location: "Busia Town, Busia County",
  tagline: "Quality healthcare, closer to home.",
  description:
    "An outpatient-focused hospital in Busia Town offering general medicine, maternal & child health, dental, laboratory, pharmacy and physiotherapy services — plus a new specialist consultancy branch.",

  phoneDisplay: "+254 700 123 456",
  phoneHref: "tel:+254700123456",
  emergencyDisplay: "+254 700 123 456",
  emergencyHref: "tel:+254700123456",
  whatsappNumber: "254700123456",
  whatsappHref:
    "https://wa.me/254700123456?text=Hello%20GoodHope%20Hospital%2C%20I%27d%20like%20to%20make%20an%20enquiry.",
  email: "info@goodhopehospital.co.ke",
  consultancyEmail: "consultancy@goodhopehospital.co.ke",

  address: {
    line1: "Kisumu–Malaba Road, Busia Town",
    line2: "Busia County, Kenya",
    full: "Kisumu–Malaba Road, Busia Town, Busia County, Kenya",
  },
  mapEmbed:
    "https://www.google.com/maps?q=Busia+Town,+Busia+County,+Kenya&output=embed",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=Busia+Town%2C+Busia+County%2C+Kenya",

  hours: [
    {
      label: "Outpatient & consultancy",
      value: "Mon – Sat · 8:00 AM – 6:00 PM",
    },
    {
      label: "Maternal & child health",
      value: "Mon – Sat · 8:00 AM – 5:00 PM",
    },
    {
      label: "Emergency & ambulance",
      value: "Open 24 hours, every day",
    },
  ],
  shortHours: "Mon – Sat · 8:00 AM – 6:00 PM",
  emergencyNote: "24/7 ambulance & urgent care",

  socials: [
    { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
    { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
    { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
  ],

  stats: [
    { value: "12,000+", label: "Patients cared for each year" },
    { value: "20+", label: "Clinical & support staff" },
    { value: "8", label: "Core health services" },
    { value: "24/7", label: "Ambulance & urgent care" },
  ],
};

export const fullAddress = `${site.address.line1}, ${site.address.line2}`;
export const fullPhone = site.phoneDisplay;
