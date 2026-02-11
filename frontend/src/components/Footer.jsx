import { Link } from "react-router-dom";
import {
  FaTwitter,
  FaFacebookF,
  FaInstagram,
  FaPhoneAlt,
  FaGlobe,
  FaCheck,
  FaPlus,
  FaAmbulance,
  FaStethoscope,
  FaHeartbeat,
  FaMapMarkerAlt,
  FaRegClock,
} from "react-icons/fa";
import { FiMapPin, FiMail, FiClock } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-slate-900 via-teal-900 to-slate-900 text-gray-300 pt-16 pb-8 mt-0 relative overflow-hidden">
      {/* Medical cross pattern background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 text-teal-500 text-6xl">+</div>
        <div className="absolute bottom-20 right-10 text-teal-500 text-6xl">+</div>
        <div className="absolute top-40 right-40 text-teal-500 text-4xl">+</div>
        <div className="absolute bottom-40 left-40 text-teal-500 text-4xl">+</div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 grid md:grid-cols-5 gap-8 relative">
        {/* Brand Section - Expanded */}
        <div className="md:col-span-2">
          <div className="relative inline-block mb-4">
            <div className="absolute -inset-1 bg-gradient-to-r from-teal-400 to-cyan-400 rounded-lg blur opacity-30"></div>
            <div className="relative flex items-center gap-3 bg-slate-900/80 backdrop-blur-sm px-4 py-2 rounded-lg">
              <div className="flex items-center justify-center w-12 h-12 bg-white rounded-lg shadow-lg">
                <div className="relative">
                  <div className="absolute w-6 h-1.5 bg-teal-600 rounded-full"></div>
                  <div className="absolute w-1.5 h-6 bg-teal-600 rounded-full"></div>
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-wide text-white">
                  Glimmer<span className="text-teal-400">Hope</span>
                </h2>
                <p className="text-xs text-teal-300/80">Accredited Hospital</p>
              </div>
            </div>
          </div>
          
          <p className="text-sm text-gray-300 leading-relaxed mb-6 max-w-md">
            Providing compassionate, innovative healthcare since 1995. 
            Our mission is to deliver excellence in patient care, medical education, 
            and community service.
          </p>
          
          {/* Trust badges */}
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="px-3 py-1 bg-teal-500/10 border border-teal-500/30 rounded-full text-xs text-teal-300 flex items-center">
              <FaHeartbeat className="mr-1" /> Level 1 Trauma Center
            </span>
            <span className="px-3 py-1 bg-teal-500/10 border border-teal-500/30 rounded-full text-xs text-teal-300 flex items-center">
              <FaStethoscope className="mr-1" /> 200+ Specialists
            </span>
            <span className="px-3 py-1 bg-teal-500/10 border border-teal-500/30 rounded-full text-xs text-teal-300 flex items-center">
              <FaRegClock className="mr-1" /> 24/7 Emergency
            </span>
          </div>
          
          {/* Emergency contact */}
          <div className="bg-gradient-to-r from-red-900/20 to-red-800/20 p-4 rounded-xl border border-red-500/30 max-w-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-red-600/20 flex items-center justify-center animate-pulse">
                <FaAmbulance className="text-red-400" />
              </div>
              <div>
                <p className="text-xs text-gray-400">Emergency Hotline</p>
                <p className="text-lg font-bold text-white">+254 700 123 911</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-5 text-white relative inline-block">
            Quick Links
            <div className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-teal-400 to-cyan-400 rounded-full"></div>
          </h3>
          <ul className="space-y-3 text-sm">
            {["Home", "About Us", "Our Doctors", "Patient Info", "Contact"].map(
              (item) => (
                <li key={item}>
                  <Link
                    to={
                      item === "Home"
                        ? "/"
                        : `/${item.toLowerCase().replace(" ", "-")}`
                    }
                    className="text-gray-400 hover:text-teal-400 transition-all duration-300 flex items-center group hover:translate-x-2"
                  >
                    <span className="w-1 h-1 bg-teal-500 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {item}
                  </Link>
                </li>
              )
            )}
          </ul>
          
          {/* CTA */}
          <div className="mt-6">
            <Link
              to="/appointments"
              className="inline-flex items-center gap-2 text-sm bg-gradient-to-r from-teal-600 to-teal-500 text-white px-4 py-2 rounded-lg hover:from-teal-700 hover:to-teal-600 transition-all duration-300 shadow-lg hover:shadow-teal-500/30"
            >
              Book Appointment
              <FaPlus className="text-xs" />
            </Link>
          </div>
        </div>

        {/* Departments */}
        <div>
          <h3 className="text-lg font-semibold mb-5 text-white relative inline-block">
            Departments
            <div className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-teal-400 to-cyan-400 rounded-full"></div>
          </h3>
          <ul className="space-y-3 text-sm">
            {[
              "Cardiology",
              "Neurology",
              "Pediatrics",
              "Oncology",
              "Orthopedics",
            ].map((dept) => (
              <li key={dept}>
                <Link
                  to={`/departments/${dept.toLowerCase()}`}
                  className="text-gray-400 hover:text-teal-400 transition-all duration-300 flex items-center group hover:translate-x-2"
                >
                  <span className="w-1 h-1 bg-teal-500 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  {dept}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Hours */}
        <div>
          <h3 className="text-lg font-semibold mb-5 text-white relative inline-block">
            Contact & Hours
            <div className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-teal-400 to-cyan-400 rounded-full"></div>
          </h3>
          
          <div className="space-y-4 text-sm">
            <div className="flex items-start">
              <FiMapPin className="h-4 w-4 mr-3 text-teal-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-white font-medium">GlimmerHope Hospital</p>
                <p className="text-gray-400">Upper Hill, Nairobi</p>
                <p className="text-gray-400">P.O. Box 12345-00100</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <FaPhoneAlt className="h-4 w-4 mr-3 text-teal-400 flex-shrink-0" />
              <div>
                <p className="text-gray-400">Main: +254 700 123 456</p>
                <p className="text-gray-400 text-xs">Appointments: +254 700 123 457</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <FiMail className="h-4 w-4 mr-3 text-teal-400 flex-shrink-0" />
              <div>
                <p className="text-gray-400">info@glimmerhope.org</p>
                <p className="text-gray-400 text-xs">appointments@glimmerhope.org</p>
              </div>
            </div>
            
            <div className="flex items-start pt-2 border-t border-gray-800">
              <FiClock className="h-4 w-4 mr-3 text-teal-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-white text-xs font-semibold">Visiting Hours</p>
                <p className="text-gray-400">Mon-Fri: 8:00 AM - 8:00 PM</p>
                <p className="text-gray-400">Sat-Sun: 9:00 AM - 5:00 PM</p>
                <p className="text-teal-400 text-xs mt-1">Emergency: 24/7</p>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="mt-6">
            <h4 className="text-sm font-semibold mb-3 text-white">Connect With Us</h4>
            <div className="flex gap-2">
              {[
                { icon: FaTwitter, color: "hover:bg-blue-400" },
                { icon: FaFacebookF, color: "hover:bg-blue-600" },
                { icon: FaInstagram, color: "hover:bg-pink-600" },
              ].map((social, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1 group"
                >
                  <social.icon className="text-gray-400 text-lg group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Accreditation Bar */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 mt-12">
        <div className="border-t border-gray-800 pt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="text-gray-500">Accredited by:</span>
            <span className="text-gray-400">Joint Commission International</span>
            <span className="w-1 h-1 bg-gray-700 rounded-full"></span>
            <span className="text-gray-400">Kenya Medical Practitioners Board</span>
            <span className="w-1 h-1 bg-gray-700 rounded-full hidden md:inline"></span>
            <span className="text-gray-400 hidden md:inline">ISO 9001:2024</span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <Link to="/privacy" className="text-gray-500 hover:text-teal-400 transition-colors">
              Privacy Policy
            </Link>
            <span className="text-gray-700">|</span>
            <Link to="/terms" className="text-gray-500 hover:text-teal-400 transition-colors">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-800/80 mt-8 pt-6 text-center text-sm text-gray-500 max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
        <p>
          © {new Date().getFullYear()} GlimmerHope Hospital. All rights reserved. 
          Empowering health, transforming lives.
        </p>
        <div className="flex items-center justify-center flex-wrap gap-2 mt-2">
          <span>Website by</span>
          <a
            href="https://glimmerink.co.ke"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-400 hover:text-white transition-all duration-300 flex items-center group"
          >
            <FaGlobe className="mr-1 group-hover:rotate-12 transition-transform" /> 
            GlimmerInk Creations
          </a>
          <span className="text-gray-700 mx-2">•</span>
          <a
            href="tel:+254746527253"
            className="hover:text-teal-400 transition-all duration-300 flex items-center"
          >
            <FaPhoneAlt className="mr-1 text-xs" /> +254 746 527 253
          </a>
          <span className="text-gray-700 mx-2">•</span>
          <span className="text-gray-600 text-xs">
            Last updated: February 2026
          </span>
        </div>
      </div>
    </footer>
  );
}