import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  MessageSquareQuote,
  Star,
} from "lucide-react";

const testimonials = [
  {
    quote:
      "I have brought my mother here for her blood pressure reviews for two years. The team is patient, the pharmacy always has her medicine, and we are never rushed.",
    name: "Mary Nafula",
    location: "Marachi, Busia County",
    service: "Outpatient care",
    avatar: "/assets/images/testimonials/maria.jpg",
  },
  {
    quote:
      "We used to travel to Kisumu for specialist reviews. Having the consultant here in Busia saves us a whole day and the bus fare. The new branch is a real blessing.",
    name: "Peter Wanyonyi",
    location: "Malaba, Busia County",
    service: "Specialist consultancy",
    avatar: "/assets/images/testimonials/robert.jpg",
  },
  {
    quote:
      "My baby's immunisations are always on schedule and the nurses explain everything in a way I understand. As a first-time mother, that confidence means a lot.",
    name: "Grace Ochieng",
    location: "Nambale, Busia County",
    service: "Maternal & child health",
    avatar: "/assets/images/testimonials/anne.png",
  },
  {
    quote:
      "Results came the same morning, and the doctor called me to explain them. That has never happened to me at any other facility.",
    name: "Joseph Wekesa",
    location: "Butula, Busia County",
    service: "Laboratory & diagnostics",
    avatar: "/assets/images/testimonials/joseph.jpg",
  },
  {
    quote:
      "After my stroke, I could not lift my arm. The physiotherapy team has helped me get back to cooking for my family. I am grateful for their patience.",
    name: "Anne Atieno",
    location: "Port Victoria, Busia County",
    service: "Physiotherapy",
    avatar: "/assets/images/testimonials/sophie.jpg",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  const go = (direction) => {
    setIndex(
      (value) => (value + direction + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="section bg-white">
      <div className="container-page grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
        <div>
          <span className="eyebrow">
            <MessageSquareQuote className="h-3.5 w-3.5" />
            Patient stories
          </span>
          <h2 className="section-title mt-4">
            Trusted by families
            <span className="block text-primary-900">across Busia County.</span>
          </h2>
          <p className="section-lead">
            Most of our patients come from a neighbour&apos;s recommendation.
            Here is what they say about their experience at Stirling.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div>
              <div className="flex items-center gap-1">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star
                    key={star}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="mt-2 font-display text-2xl font-extrabold text-slate-950">
                4.8 / 5
              </p>
              <p className="text-xs text-slate-500">Average patient rating</p>
            </div>
            <div className="h-12 w-px bg-slate-200" />
            <div>
              <p className="font-display text-2xl font-extrabold text-slate-950">
                92%
              </p>
              <p className="text-xs text-slate-500">
                Would recommend us to family
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-primary-200 hover:text-primary-800"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-primary-200 hover:text-primary-800"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <span className="ml-2 text-xs font-medium text-slate-400">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(testimonials.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        <figure
          key={current.name}
          className="relative animate-fade-up rounded-[2rem] border border-slate-200 bg-gradient-to-br from-white to-primary-50/50 p-7 shadow-card sm:p-10"
          aria-live="polite"
        >
          <MessageSquareQuote className="absolute right-7 top-6 h-12 w-12 text-primary-100" />
          <div className="flex items-center gap-1">
            {[0, 1, 2, 3, 4].map((star) => (
              <Star
                key={star}
                className="h-4 w-4 fill-amber-400 text-amber-400"
              />
            ))}
          </div>
          <blockquote className="mt-6 font-display text-xl font-semibold leading-relaxed text-slate-800 sm:text-2xl">
            &ldquo;{current.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-4 border-t border-slate-200/80 pt-6">
            <img
              src={current.avatar}
              alt={current.name}
              className="h-12 w-12 rounded-full object-cover ring-2 ring-white"
              loading="lazy"
            />
            <div>
              <p className="text-sm font-bold text-slate-900">{current.name}</p>
              <p className="flex items-center gap-1 text-xs text-slate-500">
                <MapPin className="h-3 w-3" />
                {current.location}
              </p>
            </div>
            <span className="ml-auto hidden rounded-full bg-primary-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-primary-800 sm:inline">
              {current.service}
            </span>
          </figcaption>

          <div className="mt-6 flex gap-1.5 sm:hidden">
            {testimonials.map((testimonial, dot) => (
              <button
                key={testimonial.name}
                type="button"
                aria-label={`Show testimonial ${dot + 1}`}
                onClick={() => setIndex(dot)}
                className={`h-1.5 rounded-full transition-all ${
                  dot === index ? "w-6 bg-primary" : "w-2 bg-slate-300"
                }`}
              />
            ))}
          </div>
        </figure>
      </div>
    </section>
  );
}


