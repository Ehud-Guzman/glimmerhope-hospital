// Emergency.jsx - Clean and consistent
import DepartmentLayout from "../../components/DepartmentLayout";
import EmergencyImportance from "./emergency/EmergencyImportance";
import EmergencyProcess from "./emergency/EmergencyProcess";
import EmergencyTestimonials from "./emergency/EmergencyTestimonials";

export default function Emergency() {
  const services = [
    {
      img: "/assets/images/services/ambulance.jpg",
      title: "24/7 Ambulance",
      desc: "Rapid response with fully-equipped ambulances for all emergencies."
    },
    {
      img: "/assets/images/services/trauma.jpg",
      title: "Trauma Care",
      desc: "Immediate care for accidents, injuries, and critical trauma cases."
    },
    {
      img: "/assets/images/services/icu.webp",
      title: "Critical ICU",
      desc: "Advanced intensive care units with expert monitoring."
    },
    {
      img: "/assets/images/services/emergency-doctors.jpg",
      title: "Expert Emergency Doctors",
      desc: "Highly trained emergency physicians available round the clock."
    }
  ];

  return (
    <DepartmentLayout
      title="Emergency"
      description="Around-the-clock emergency medical care for critical situations."
      heroImage="/assets/images/departments/emergency.jpeg"
      services={services}
      ImportanceComponent={EmergencyImportance}
      ProcessComponent={EmergencyProcess}
      TestimonialsComponent={EmergencyTestimonials}
    />
  );
}