import {
  Briefcase,
  Home,
  Info,
  Phone,
  Stethoscope,
  Users,
} from "lucide-react";

export const navItems = [
  { name: "Home", path: "/", icon: Home, feature: "home" },
  {
    name: "Services",
    path: "/services",
    icon: Stethoscope,
    feature: "departments",
    hasDropdown: true,
  },
  {
    name: "Consultancy",
    path: "/consultancy",
    icon: Briefcase,
    feature: "departments",
    badge: "New",
  },
  { name: "Our Team", path: "/doctors", icon: Users, feature: "doctors" },
  { name: "About", path: "/about", icon: Info, feature: "about" },
  { name: "Contact", path: "/contact", icon: Phone, feature: "contact" },
];


