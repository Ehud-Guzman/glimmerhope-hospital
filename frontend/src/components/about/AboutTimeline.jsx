const milestones = [
  {
    year: "2016",
    title: "A clinic opens on Kisumu–Malaba Road",
    description:
      "Three clinicians and a small support team begin offering outpatient consultations to Busia Town.",
    image: "/assets/images/timeline/founded.jpg",
  },
  {
    year: "2019",
    title: "Maternal health and laboratory added",
    description:
      "Antenatal clinics, childhood immunisations and an on-site laboratory bring more care under one roof.",
    image: "/assets/images/departments/pediatrics.jpg",
  },
  {
    year: "2022",
    title: "Dental, pharmacy and physiotherapy",
    description:
      "The hospital expands to support everyday family needs — from toothache to stroke rehabilitation.",
    image: "/assets/images/departments/recovery.jpg",
  },
  {
    year: "2025",
    title: "Specialist Consultancy branch opens",
    description:
      "Visiting consultants begin scheduled clinics in Busia, reducing the need to travel for expert opinions.",
    image: "/assets/images/doctors.jpg",
    badge: "New branch",
  },
];

export default function AboutTimeline() {
  return (
    <section className="section bg-white">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="eyebrow">Our journey</span>
          <h2 className="section-title mt-4">
            Steady growth, one community at a time.
          </h2>
          <p className="section-lead">
            We have grown carefully — adding services only when we could staff
            and run them well. That is why families trust us with more than a
            single visit.
          </p>
        </div>

        <div className="relative mt-12">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-slate-200 sm:left-[27px]" />

          <ol className="space-y-6">
            {milestones.map((milestone) => (
              <li key={milestone.year} className="relative pl-14 sm:pl-20">
                <span className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-primary-900 font-display text-[10px] font-bold text-white shadow-sm sm:h-14 sm:w-14 sm:text-xs">
                  {milestone.year}
                </span>

                <div className="grid gap-5 overflow-hidden rounded-3xl border border-slate-200 bg-slate-50/50 p-5 sm:grid-cols-[1fr_200px] sm:items-center sm:p-6">
                  <div>
                    {milestone.badge && (
                      <span className="mb-2 inline-block rounded-full bg-secondary-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-secondary-700 ring-1 ring-inset ring-secondary-100">
                        {milestone.badge}
                      </span>
                    )}
                    <h3 className="font-display text-lg font-bold text-slate-950">
                      {milestone.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {milestone.description}
                    </p>
                  </div>
                  <img
                    src={milestone.image}
                    alt={milestone.title}
                    className="h-32 w-full rounded-2xl object-cover sm:h-28"
                    loading="lazy"
                  />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
