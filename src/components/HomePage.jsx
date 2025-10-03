import { useState, useMemo, useContext } from "react";
import { Link } from "react-router-dom";
import { events, categories } from "./EventDetails";
import { MyContext } from "../ThemeChange";

const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { theme } = useContext(MyContext);

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || event.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const getCategoryClass = (category) => {
    const categoryMap = {
      Music: "bg-purple-100 text-purple-600",
      Education: "bg-blue-100 text-blue-600",
      Sports: "bg-green-100 text-green-600",
      Art: "bg-pink-100 text-pink-600",
      Career: "bg-orange-200 text-orange-600",
      Entertainment: "bg-yellow-100 text-amber-600",
    };
    return categoryMap[category] || "bg-purple-100 text-purple-600";
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative overflow-hidden">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1
          className={`text-4xl font-bold mb-4 transition-colors duration-300 ${
            theme ? "text-white" : "text-gray-900"
          }`}
        >
          Discover Amazing Events
        </h1>
        <p
          className={`text-xl max-w-2xl mx-auto transition-colors duration-300 ${
            theme ? "text-gray-300" : "text-gray-600"
          }`}
        >
          Find and book tickets for concerts, workshops, sports events, and more
          on campus.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search events..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={`w-full px-4 py-2 border rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 ${
            theme
              ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-blue-300"
              : "bg-white border-gray-300 text-gray-900 focus:ring-blue-500"
          }`}
        />

        <div className="flex flex-wrap gap-2 mt-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`${
                selectedCategory === category
                  ? "bg-blue-600 text-white"
                  : theme
                  ? "bg-gray-600 text-gray-200 hover:bg-gray-500"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              } px-4 py-2 rounded-full text-sm font-medium transition-colors`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full filter blur-3xl opacity-30 -translate-y-48 animate-bounce"></div>
        <div className="pointer-events-none absolute bottom-0 left-10 w-96 h-96 bg-gradient-to-l from-cyan-400 to-emerald-500 rounded-full filter blur-3xl opacity-20 dark:opacity-60 translate-y-48 drop-shadow-xl dark:drop-shadow-2xl animate-pulse"></div>
        <div className="pointer-events-none absolute bottom-10 right-10 w-[28rem] h-[28rem] bg-gradient-to-l from-blue-600 to-cyan-500 rounded-full filter blur-3xl opacity-20 dark:opacity-70 translate-y-24 drop-shadow-xl dark:drop-shadow-2xl animate-pulse"></div>
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[32rem] bg-gradient-to-br from-fuchsia-500 to-violet-600 rounded-full filter blur-3xl opacity-10 dark:opacity-50 animate-ping"></div>
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (
            <div
              key={event.id}
              className={`transform transition-shadow transition-transform duration-200 ${
                theme
                  ? "bg-gray-700 shadow-md hover:shadow-xl"
                  : "bg-white shadow-md hover:shadow-xl"
              } rounded-lg overflow-hidden hover:scale-105 z-10`}
            >
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <span
                    className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${getCategoryClass(
                      event.category
                    )}`}
                  >
                    {event.category}
                  </span>
                  <span className="text-lg font-semibold text-green-600">
                    {event.price === 0 ? "Free" : `$${event.price}`}
                  </span>
                </div>

                <h3
                  className={`${
                    theme ? "text-white" : "text-gray-900"
                  } text-xl font-bold mb-2`}
                >
                  {event.title}
                </h3>

                <div
                  className={`${
                    theme ? "text-gray-300" : "text-gray-500"
                  } text-sm mb-2`}
                >
                  <p>
                    📅 {formatDate(event.date)} at {event.time}
                  </p>
                  <p>📍 {event.location}</p>
                  <p>🎫 {event.availableTickets} tickets available</p>
                </div>

                <p
                  className={`text-sm mb-4 transition-colors duration-300 ${
                    theme ? "text-gray-300" : "text-gray-600"
                  }`}
                  style={{
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {event.description}
                </p>

                <Link
                  to={`/event/${event.id}`}
                  className="w-full text-center block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-12 text-gray-500">
            <h3
              className={`text-xl font-semibold mb-2 transition-colors duration-300 ${
                theme ? "text-white" : "text-gray-900"
              }`}
            >
              No events found
            </h3>
            <p
              className={`transition-colors duration-300 ${
                theme ? "text-gray-300" : "text-gray-600"
              }`}
            >
              Try adjusting your search or filter criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
