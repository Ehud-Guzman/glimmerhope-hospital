// Orthopedics.jsx - Clean and consistent
import DepartmentLayout from "../../components/DepartmentLayout";
import OrthopedicsImportance from "./orthopedics/OrthopedicsImportance";
import OrthopedicsProcess from "./orthopedics/OrthopedicsProcess";
import OrthopedicsTestimonials from "./orthopedics/OrthopedicsTestimonials";

export default function Orthopedics() {
  const services = [
    {
      img: "/assets/images/services/joint.jpg",
      title: "Joint & Bone Surgery",
      desc: "Expert joint replacement and arthroscopic procedures for mobility."
    },
    {
      img: "/assets/images/services/sport-injury.jpg",
      title: "Sports Injury Rehab",
      desc: "Rapid recovery programs tailored for athletes and active individuals."
    },
    {
      img: "/assets/images/services/diagnostics.png",
      title: "Advanced Diagnostics",
      desc: "High-tech imaging and bone scans for accurate diagnosis."
    },
    {
      img: "/assets/images/services/personalized-care.jpeg",
      title: "Personalized Care",
      desc: "Individualized treatment plans for lasting mobility and health."
    }
  ];

  return (
    <DepartmentLayout
      title="Orthopedics"
      description="Bone, joint, and muscle treatments for active living."
      heroImage="/assets/images/departments/orthopedics.jpg"
      services={services}
      ImportanceComponent={OrthopedicsImportance}
      ProcessComponent={OrthopedicsProcess}
      TestimonialsComponent={OrthopedicsTestimonials}
    />
  );
}