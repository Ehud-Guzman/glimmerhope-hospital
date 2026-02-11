// Neurology.jsx - Clean and consistent
import DepartmentLayout from "../../components/DepartmentLayout";
import NeurologyImportance from "./neurology/NeurologyImportance";
import NeurologyProcess from "./neurology/NeurologyProcess";
import NeurologyTestimonials from "./neurology/NeurologyTestimonials";

export default function Neurology() {
  const services = [
    {
      img: "/assets/images/services/diagnostics.png",
      title: "Diagnostics",
      desc: "Advanced diagnostic imaging and tests."
    },
    {
      img: "/assets/images/services/neurologist.jpg",
      title: "Expert Neurologists",
      desc: "Specialist neurologists with years of expertise."
    },
    {
      img: "/assets/images/services/personalized-care.jpeg",
      title: "Personalized Care",
      desc: "Tailored treatment plans for each patient."
    },
    {
      img: "/assets/images/services/recovery.jpg",
      title: "Monitoring & Rehab",
      desc: "Ongoing neurological monitoring and rehabilitation."
    }
  ];

  return (
    <DepartmentLayout
      title="Neurology"
      description="Comprehensive brain and nervous system care."
      heroImage="/assets/images/departments/neurology.jpg"
      services={services}
      ImportanceComponent={NeurologyImportance}
      ProcessComponent={NeurologyProcess}
      TestimonialsComponent={NeurologyTestimonials}
    />
  );
}