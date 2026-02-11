// Oncology.jsx - Clean and consistent
import DepartmentLayout from "../../components/DepartmentLayout";
import OncologyImportance from "./oncology/OncologyImportance";
import OncologyProcess from "./oncology/OncologyProcess";
import OncologyTestimonials from "./oncology/OncologyTestimonials";

export default function Oncology() {
  const services = [
    {
      img: "/assets/images/services/diagnostics.png",
      title: "Advanced Diagnostics",
      desc: "Cutting-edge imaging and lab facilities for accurate detection."
    },
    {
      img: "/assets/images/services/treatment.jpg",
      title: "Multidisciplinary Care",
      desc: "A team approach integrating surgery, chemo, and radiotherapy."
    },
    {
      img: "/assets/images/services/personalized-care.jpeg",
      title: "Personalized Plans",
      desc: "Tailored treatment strategies with ongoing monitoring."
    },
    {
      img: "/assets/images/services/support.jpg",
      title: "Support & Counseling",
      desc: "Emotional, nutritional, and psychological support for patients and families."
    }
  ];

  return (
    <DepartmentLayout
      title="Oncology"
      description="Comprehensive cancer care — from diagnosis to recovery."
      heroImage="/assets/images/departments/oncology.jpg"
      services={services}
      ImportanceComponent={OncologyImportance}
      ProcessComponent={OncologyProcess}
      TestimonialsComponent={OncologyTestimonials}
    />
  );
}