// Create a reusable DepartmentLayout component
// components/DepartmentLayout.jsx
import { Link } from "react-router-dom";

export default function DepartmentLayout({ 
  title, 
  description, 
  heroImage, 
  services = [],
  ImportanceComponent,
  ProcessComponent,
  TestimonialsComponent 
}) {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative h-96 bg-cover bg-center"
        style={{ backgroundImage: `url('${heroImage}')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-teal-900/40 flex flex-col justify-center items-center text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            {title}
          </h1>
          <p className="text-white text-lg max-w-2xl drop-shadow-md">
            {description}
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
        <h2 className="text-3xl font-semibold text-gray-900 text-center mb-12">
          Our {title} Services
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-lg transition-all duration-300 border border-gray-100"
            >
              <img
                src={service.img}
                alt={service.title}
                className="h-20 w-20 object-cover mb-4 rounded-full border-2 border-teal-100 p-1"
              />
              <h3 className="text-lg font-semibold mb-2 text-gray-900">{service.title}</h3>
              <p className="text-gray-600 text-sm">{service.desc}</p>
            </div>
          ))}
        </div>

        {/* Modular Sections */}
        {ImportanceComponent && <ImportanceComponent />}
        {ProcessComponent && <ProcessComponent />}
        {TestimonialsComponent && <TestimonialsComponent />}

        {/* Back Button */}
        <div className="text-center mt-12">
          <Link
            to="/departments"
            className="inline-block px-8 py-3 bg-teal-700 text-white font-medium rounded-lg hover:bg-teal-800 transition-colors duration-300 shadow-sm"
          >
            ← Back to Departments
          </Link>
        </div>
      </section>
    </>
  );
}