import React from "react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-teal-50 via-white to-teal-50 overflow-hidden">
      {/* Hero Content */}
      <div className="relative max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left: Text */}
        <div>
          {/* Trust badge */}
          <div className="inline-flex items-center gap-2 bg-teal-100 px-4 py-2 rounded-full mb-6">
            <span className="text-xs font-semibold text-teal-800">JOINT COMMISSION ACCREDITED</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            Trusted Healthcare for Every{" "}
            <span className="text-teal-700">Generation</span>
          </h1>
          
          <p className="text-lg text-gray-600 mb-8 max-w-lg">
            Delivering compassionate care, advanced treatments, and a healthier
            tomorrow — all under one roof.
          </p>
          
          <div className="flex gap-4 mb-8">
            <Link
              to="/appointments"
              className="px-6 py-3 rounded-xl bg-teal-700 text-white font-semibold shadow-lg hover:bg-teal-800 transition"
            >
              Book Appointment
            </Link>
            <Link
              to="/departments"
              className="px-6 py-3 rounded-xl bg-white text-teal-700 border border-teal-200 font-semibold shadow-sm hover:bg-teal-50 transition"
            >
              Explore Departments
            </Link>
          </div>

          {/* Emergency contact */}
          <div className="flex items-center gap-3 bg-white rounded-xl p-4 border border-teal-100">
            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
              <span className="text-red-600 font-bold text-lg">24/7</span>
            </div>
            <div>
              <p className="text-xs text-gray-500">Emergency Hotline</p>
              <a href="tel:+254700123911" className="text-lg font-bold text-gray-900 hover:text-teal-700">
                +254 700 123 911
              </a>
            </div>
          </div>
        </div>

        {/* Right: 2x2 Image Grid */}
        <div className="grid grid-cols-2 gap-4">
          <img
            src="assets/images/ultrasound.jpg"
            alt="Ultrasound machine"
            className="rounded-xl shadow-lg object-cover h-48 w-full"
          />
          <img
            src="assets/images/patients.jpg"
            alt="Patients receiving care"
            className="rounded-xl shadow-lg object-cover h-48 w-full"
          />
          <img
            src="assets/images/doctors.jpg"
            alt="Team of doctors"
            className="rounded-xl shadow-lg object-cover h-48 w-full"
          />
          <img
            src="assets/images/modernhospital.jpg"
            alt="Modern hospital building"
            className="rounded-xl shadow-lg object-cover h-48 w-full"
          />
        </div>
      </div>
    </section>
  );
}