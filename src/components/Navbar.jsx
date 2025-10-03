import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { MyContext } from "../ThemeChange";

const Navbar = () => {
  const location = useLocation();
  const { theme, toggleTheme } = useContext(MyContext);

  return (
    <nav className={`shadow-lg transition-colors duration-300 ${
      theme ? "bg-gray-800" : "bg-white"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link 
              to="/" 
              className={`text-2xl font-bold transition-colors duration-300 ${
                theme ? "text-blue-400" : "text-blue-600"
              }`}
            >
              School Event Booking
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className={`${
                theme 
                  ? "bg-gray-700 text-white hover:bg-gray-600" 
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              } text-sm font-medium px-4 py-2 rounded-lg transition-colors duration-300 border ${
                theme ? "border-gray-600" : "border-gray-300"
              }`}
            >
              {theme ? "☀️ Light " : " 🌙 Dark"} Mode
            </button>

            <div className="flex space-x-8">
              <Link
                to="/"
                className={`transition-colors duration-300 ${
                  location.pathname === "/" ? (theme ? "text-blue-400 font-semibold" : "text-blue-600 font-semibold") : ""
                } ${theme ? "text-gray-300 hover:text-white" : "text-gray-600 hover:text-blue-600"}`}
              >
                Home
              </Link>
              <Link
                to="/profile"
                className={`transition-colors duration-300 ${
                  location.pathname === "/profile" ? (theme ? "text-blue-400 font-semibold" : "text-blue-600 font-semibold") : ""
                } ${theme ? "text-gray-300 hover:text-white" : "text-gray-600 hover:text-blue-600"}`}
              >
                My Bookings
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

