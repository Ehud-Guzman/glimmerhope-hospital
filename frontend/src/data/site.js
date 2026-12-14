// Central brand + contact details for GoodHope Hospital, Busia.
// Demo contact details point to GlimmerInk until a client supplies their own.

export const site = {
  name: "GoodHope Hospital",
  shortName: "GoodHope",
  descriptor: "Hospital & Specialist Consultancy",
  location: "Busia Town, Busia County",
  tagline: "Quality healthcare, closer to home.",
  description:
    "An outpatient-focused hospital in Busia Town offering general medicine, maternal & child health, dental, laboratory, pharmacy and physiotherapy services — plus a new specialist consultancy branch.",

  phoneDisplay: "+254 746 527 253",
  phoneHref: "tel:+254746527253",
  emergencyDisplay: "+254 746 527 253",
  emergencyHref: "tel:+254746527253",
  whatsappNumber: "254746527253",
  whatsappHref:
    "https://wa.me/254746527253?text=Hello%20GlimmerInk%2C%20I%27d%20like%20to%20ask%20about%20the%20GoodHope%20hospital%20demo.",
  email: "nyamuehud@gmail.com",
  consultancyEmail: "nyamuehud@gmail.com",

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
    {
      label: "Instagram",
      href: "https://www.instagram.com/glimmerink.creations",
      icon: "instagram",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/glimmerink",
      icon: "linkedin",
    },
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
