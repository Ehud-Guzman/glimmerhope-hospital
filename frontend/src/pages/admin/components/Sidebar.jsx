import { Link } from "react-router-dom";
import { FaCalendarCheck, FaCog, FaUserCircle } from "react-icons/fa";

export default function Sidebar({ active, setActive }) {
  const links = [
    { id: "appointments", label: "Appointments", icon: <FaCalendarCheck /> },
    { id: "settings", label: "Settings", icon: <FaCog /> },
  ];

  return (
    <aside className="relative flex h-screen w-64 flex-col border-r border-gray-100 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <div className="mb-8 flex items-center space-x-3 p-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
          S
        </div>
        <div>
          <h1 className="text-lg font-semibold leading-tight text-gray-800 dark:text-gray-100">
            Stirling Admin
          </h1>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">
            Busia · Demo
          </p>
        </div>
      </div>

      <ul className="space-y-1">
        {links.map((link) => (
          <li key={link.id}>
            <button
              onClick={() => setActive(link.id)}
              className={`flex w-full items-center space-x-3 rounded-xl p-3 text-left transition-all duration-200 ${
                active === link.id
                  ? "bg-blue-50 text-blue-600 border-r-2 border-blue-500 dark:bg-blue-900 dark:text-blue-400"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-100"
              }`}
            >
              <span className="text-lg">{link.icon}</span>
              <span className="font-medium">{link.label}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-auto rounded-xl border border-gray-100 bg-gray-50 p-3 dark:border-gray-600 dark:bg-gray-700">
        <div className="flex items-center space-x-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 text-gray-600 dark:bg-gray-600 dark:text-gray-200">
            <FaUserCircle />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-gray-700 dark:text-gray-100">
              Front desk
            </p>
            <p className="truncate text-xs text-gray-500 dark:text-gray-300">
              info@stirlinghospital.co.ke
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
