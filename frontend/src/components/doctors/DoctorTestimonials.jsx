import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    patient: "Mary Nafula",
    location: "Marachi",
    text: "Dr. Aisha has looked after my blood pressure for two years. She explains my results and never makes me feel like a number.",
    doctor: "Dr. Aisha Mwangi",
  },
  {
    patient: "Peter Wanyonyi",
    location: "Malaba",
    text: "I saw the consultant here in Busia instead of travelling to Kisumu. He had read my file before I sat down. That made a difference.",
    doctor: "Dr. Brian Wekesa",
  },
  {
    patient: "Grace Ochieng",
    location: "Nambale",
    text: "The nurses in the child clinic are patient with my baby and answer all my first-time-mother questions.",
    doctor: "Dr. John Ouma",
  },
];

export default function DoctorTestimonials() {
  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow">Patient feedback</span>
          <h2 className="section-title mt-4">What patients tell us.</h2>
        </div>
        <p className="flex items-center gap-2 text-sm font-medium text-slate-500">
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          4.8 average across our clinical team
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {testimonials.map((testimonial) => (
          <figure
            key={testimonial.patient}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <Quote className="h-5 w-5 text-primary-200" />
            <blockquote className="mt-3 text-sm leading-relaxed text-slate-600">
              &ldquo;{testimonial.text}&rdquo;
            </blockquote>
            <figcaption className="mt-4 border-t border-slate-100 pt-3">
              <p className="text-sm font-bold text-slate-900">
                {testimonial.patient}
              </p>
              <p className="text-xs text-slate-500">
                {testimonial.location} · {testimonial.doctor}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
