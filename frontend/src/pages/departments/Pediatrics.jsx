// Pediatrics.jsx - Clean and consistent
import DepartmentLayout from "../../components/DepartmentLayout";
import PediatricsImportance from "./pediatrics/PediatricsImportance";
import PediatricsProcess from "./pediatrics/PediatricsProcess";
import PediatricsTestimonials from "./pediatrics/PediatricsTestimonials";

export default function Pediatrics() {
  const services = [
    {
      img: "/assets/images/services/wellness.png",
      title: "Wellness Checks",
      desc: "Regular check-ups and preventive health guidance."
    },
    {
      img: "/assets/images/services/immunization.jpg",
      title: "Immunizations",
      desc: "Safe and timely vaccinations for all ages."
    },
    {
      img: "/assets/images/services/specialized-care.jpg",
      title: "Specialized Treatments",
      desc: "Pediatric care for acute and chronic conditions."
    },
    {
      img: "/assets/images/services/family-support.jpg",
      title: "Family Support",
      desc: "Friendly environment and guidance for families."
    }
  ];

  return (
    <DepartmentLayout
      title="Pediatrics"
      description="Compassionate care for infants, children, and adolescents."
      heroImage="/assets/images/departments/pediatrics.jpg"
      services={services}
      ImportanceComponent={PediatricsImportance}
      ProcessComponent={PediatricsProcess}
      TestimonialsComponent={PediatricsTestimonials}
    />
  );
}