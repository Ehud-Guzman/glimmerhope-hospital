import { lazy, Suspense } from "react";
import { Navigate, Route, Routes, useParams } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

// Homepage sections
import Hero from "./components/Hero";
import QuickStats from "./components/QuickStats";
import Services from "./components/Services";
import ConsultancyHighlight from "./components/ConsultancyHighlight";
import DoctorsSpotlight from "./components/DoctorsSpotlight";
import Testimonials from "./components/Testimonials";
import CTABanner from "./components/CTABanner";

// Pages are loaded on demand to keep the homepage bundle lean.
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Doctors = lazy(() => import("./pages/Doctors"));
const DoctorProfile = lazy(() => import("./components/doctors/DoctorProfile"));
const ServicesPage = lazy(() => import("./pages/Services"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"));
const Consultancy = lazy(() => import("./pages/Consultancy"));
const EmergencyP = lazy(() => import("./pages/EmergencyP"));
const BookAppointment = lazy(() => import("./pages/book/BookAppointment"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Features and config
import features from "../features.json";
import { ACTIVE_TIER } from "../config";

function RouteLoading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <span className="h-9 w-9 animate-spin rounded-full border-[3px] border-primary-100 border-t-primary" />
      <span className="sr-only">Loading page…</span>
    </div>
  );
}

// Old department URLs → new service pages
const legacyDepartmentMap = {
  cardiology: "outpatient-general-medicine",
  neurology: "laboratory-diagnostics",
  pediatrics: "maternal-child-health",
  orthopedics: "physiotherapy-rehab",
  oncology: "specialist-consultancy",
  surgery: "specialist-consultancy",
  gynecology: "maternal-child-health",
  emergency: "emergency-urgent-care",
};

function LegacyDepartmentRedirect() {
  const { slug } = useParams();
  const target = legacyDepartmentMap[slug] || "";
  return <Navigate to={`/services/${target}`.replace(/\/$/, "")} replace />;
}

export default function App() {
  const enabledFeatures = features[ACTIVE_TIER] || features.premium;

  const hasFeature = (feature) => {
    const value = enabledFeatures[feature];
    return value === true || value === "full" || value === "request";
  };

  const isAdmin = ACTIVE_TIER === "admin";

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <ScrollToTop />
      <Navbar enabledFeatures={enabledFeatures} />

      <main className="flex-1">
        <Suspense fallback={<RouteLoading />}>
          <Routes>
          {/* Homepage */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <QuickStats />
                <Services />
                <ConsultancyHighlight />
                <DoctorsSpotlight />
                <Testimonials />
                <CTABanner />
              </>
            }
          />

          {/* Services */}
          {hasFeature("services") && (
            <>
              <Route path="/services" element={<ServicesPage />} />
              {hasFeature("departments") && (
                <Route path="/services/:slug" element={<ServiceDetail />} />
              )}
            </>
          )}

          {/* Specialist consultancy branch */}
          {hasFeature("departments") && (
            <Route path="/consultancy" element={<Consultancy />} />
          )}

          {/* About */}
          {hasFeature("about") && <Route path="/about" element={<About />} />}

          {/* Team */}
          {hasFeature("doctors") && (
            <>
              <Route path="/doctors" element={<Doctors />} />
              <Route path="/doctors/:slug" element={<DoctorProfile />} />
            </>
          )}

          {/* Contact */}
          {hasFeature("contact") && (
            <Route path="/contact" element={<Contact />} />
          )}

          {/* Emergency */}
          {hasFeature("emergency") && (
            <Route path="/emergency" element={<EmergencyP />} />
          )}

          {/* Booking */}
          {hasFeature("appointments") && (
            <Route path="/book" element={<BookAppointment />} />
          )}

          {/* Admin demo */}
          {isAdmin && <Route path="/admin" element={<AdminDashboard />} />}

          {/* Legacy URLs */}
          <Route path="/departments" element={<Navigate to="/services" replace />} />
          <Route path="/departments/:slug" element={<LegacyDepartmentRedirect />} />
          <Route path="/appointments" element={<Navigate to="/book" replace />} />
          <Route path="/doctors/:slug/*" element={<Navigate to="/doctors" replace />} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

