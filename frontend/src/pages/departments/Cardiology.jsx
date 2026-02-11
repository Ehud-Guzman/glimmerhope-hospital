// Cardiology.jsx - Clean and consistent
import DepartmentLayout from "../../components/DepartmentLayout";
import CardiologyImportance from "./cardiology/CardiologyImportance";
import CardiologyProcess from "./cardiology/CardiologyProcess";
import CardiologyTestimonials from "./cardiology/CardiologyTestimonials";

export default function Cardiology() {
  const services = [
    {
      img: "/assets/images/services/diagnostics.png",
      title: "Diagnostics",
      desc: "State-of-the-art diagnostic and treatment facilities."
    },
    {
      img: "/assets/images/services/cardiologist.jpg",
      title: "Expert Cardiologists",
      desc: "Expert cardiologists with decades of experience."
    },
    {
      img: "/assets/images/services/personalized-care.jpeg",
      title: "Personalized Care",
      desc: "Tailored care plans for every patient."
    },
    {
      img: "/assets/images/services/emergency.jpg",
      title: "24/7 Emergency",
      desc: "Around-the-clock emergency cardiac services."
    }
  ];

  return (
    <DepartmentLayout
      title="Cardiology"
      description="Advanced heart care and diagnostics tailored for every patient."
      heroImage="/assets/images/departments/Cardiology.jpg"
      services={services}
      ImportanceComponent={CardiologyImportance}
      ProcessComponent={CardiologyProcess}
      TestimonialsComponent={CardiologyTestimonials}
    />
  );
}