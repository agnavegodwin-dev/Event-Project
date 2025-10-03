import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

export const events = [
  {
    id: 1,
    title: "Campus Music Festival",
    date: "2025-03-15",
    time: "18:00",
    location: "Main Campus Grounds",
    price: 25,
    category: "Music",
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400",
    description: "Join us for an amazing night of live music featuring local bands and artists. Food trucks and drinks available.",
    capacity: 500,
    availableTickets: 350
  },
  {
    id: 2,
    title: "Tech Workshop: AI & Machine Learning",
    date: "2025-03-20",
    time: "14:00",
    location: "Computer Science Building",
    price: 15,
    category: "Education",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop&crop=center",
    description: "Learn the fundamentals of AI and machine learning with hands-on projects and expert guidance.",
    capacity: 50,
    availableTickets: 30
  },
  {
    id: 3,
    title: "Basketball Championship",
    date: "2025-03-25",
    time: "19:30",
    location: "Sports Complex",
    price: 10,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400",
    description: "Watch the final championship game between the top two teams. Free snacks and drinks included.",
    capacity: 200,
    availableTickets: 150
  },
  {
    id: 4,
    title: "Art Exhibition Opening",
    date: "2025-03-18",
    time: "17:00",
    location: "Art Gallery",
    price: 0,
    category: "Art",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400",
    description: "Explore contemporary art from student artists. Light refreshments will be served.",
    capacity: 100,
    availableTickets: 80
  },
  {
    id: 5,
    title: "Career Fair 2024",
    date: "2025-03-22",
    time: "10:00",
    location: "Student Center",
    price: 0,
    category: "Career",
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400",
    description: "Connect with top employers and discover internship and job opportunities.",
    capacity: 300,
    availableTickets: 250
  },
  {
    id: 6,
    title: "Comedy Night",
    date: "2025-03-28",
    time: "20:00",
    location: "Auditorium",
    price: 20,
    category: "Entertainment",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    description: "Laugh the night away with professional comedians and student performers.",
    capacity: 150,
    availableTickets: 120
  }
];

export const categories = ["All", "Music", "Education", "Sports", "Art", "Career", "Entertainment"];

const EventDetails = ({ onBooking }) => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [ticketCount, setTicketCount] = useState(1);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    const foundEvent = events.find(e => e.id === parseInt(id));
    setEvent(foundEvent);
  }, [id]);

  if (!event) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="loading">
          <div className="text-xl">Event not found</div>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getCategoryClass = (category) => {
    const categoryMap = {
      'Music': 'bg-purple-100 text-purple-600',
      'Education': 'bg-blue-100 text-blue-600',
      'Sports': 'bg-green-100 text-green-600',
      'Art': 'bg-pink-100 text-pink-600',
      'Career': 'bg-orange-200 text-orange-600',
      'Entertainment': 'bg-yellow-100 text-amber-600'
    };
    return categoryMap[category] || 'bg-purple-100 text-purple-600';
  };

  const handleBooking = (e) => {
    e.preventDefault();
    
    if (ticketCount > event.availableTickets) {
      alert('Not enough tickets available!');
      return;
    }

    const booking = {
      id: Date.now(),
      eventId: event.id,
      eventTitle: event.title,
      eventDate: event.date,
      eventTime: event.time,
      eventLocation: event.location,
      ticketCount,
      customerName,
      customerEmail,
      totalPrice: event.price * ticketCount,
      bookingDate: new Date().toISOString(),
      status: 'confirmed'
    };

    onBooking(booking);
    setBookingSuccess(true);
    setShowBookingForm(false);
  };

  const totalPrice = event.price * ticketCount;

  return (
    <div className="relative overflow-hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Background blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-[28rem] h-[28rem] bg-gradient-to-br from-purple-600 to-pink-500 rounded-full filter blur-3xl opacity-20 dark:opacity-50 animate-pulse"></div>
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-[28rem] h-[28rem] bg-gradient-to-tl from-cyan-400 to-emerald-500 rounded-full filter blur-3xl opacity-20 dark:opacity-60 animate-ping"></div>
      {/* Back Button */}
      <Link to="/" className="text-blue-600 hover:text-blue-800 mb-6 inline-block">
        ← Back to Events
      </Link>

      {/* Event Hero */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16 rounded-lg mb-8">
        <div className="max-w-4xl mx-auto text-center">
          <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${getCategoryClass(event.category)} mb-4`}>
            {event.category}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{event.title}</h1>
          <div className="text-xl space-y-2">
            <p>📅 {formatDate(event.date)} at {event.time}</p>
            <p>📍 {event.location}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Event Information */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold mb-4">About This Event</h2>
            <p className="text-gray-700 leading-relaxed mb-6">{event.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Event Details</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>📅 Date: {formatDate(event.date)}</li>
                  <li>🕐 Time: {event.time}</li>
                  <li>📍 Location: {event.location}</li>
                  <li>🎫 Capacity: {event.capacity} people</li>
                  <li>🎫 Available: {event.availableTickets} tickets</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Pricing</h3>
                <div className="text-2xl font-bold text-green-600">
                  {event.price === 0 ? 'Free' : `$${event.price} per ticket`}
                </div>
                {event.price > 0 && (
                  <p className="text-sm text-gray-600 mt-1">
                    Total for {ticketCount} ticket{ticketCount > 1 ? 's' : ''}: ${totalPrice}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Booking Section */}
        <div className="lg:col-span-1">
          {bookingSuccess ? (
            <div className="bg-white rounded-lg shadow p-6">
              <div className="text-center">
                <div className="text-green-600 text-6xl mb-4">✅</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Booking Confirmed!</h3>
                <p className="text-gray-600 mb-4">
                  Your tickets have been reserved. You'll receive a confirmation email shortly.
                </p>
                <Link to="/profile" className="w-full text-center block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                  View My Bookings
                </Link>
              </div>
            </div>
          ) : showBookingForm ? (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-bold mb-6">Book Your Tickets</h3>
              
              <form onSubmit={handleBooking}>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Number of Tickets</label>
                  <select
                    value={ticketCount}
                    onChange={(e) => setTicketCount(parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    max={event.availableTickets}
                  >
                    {Array.from({ length: Math.min(event.availableTickets, 10) }, (_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1} ticket{(i + 1) > 1 ? 's' : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                  <input
                    type="text"
                    placeholder='FullName'
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder='Email'
                    required
                  />
                </div>

                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <h4 className="font-semibold mb-2">Booking Summary</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>{event.title}</span>
                      <span>{ticketCount} ticket{ticketCount > 1 ? 's' : ''}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Price per ticket:</span>
                      <span>{event.price === 0 ? 'Free' : `$${event.price}`}</span>
                    </div>
                    <div className="flex justify-between font-semibold border-t pt-2">
                      <span>Total:</span>
                      <span>{event.price === 0 ? 'Free' : `$${totalPrice}`}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                    Confirm Booking
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowBookingForm(false)}
                    className="w-full bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-bold mb-4">Ready to Book?</h3>
              <p className="text-gray-600 mb-6">
                {event.availableTickets} tickets available
              </p>
              
              {event.availableTickets > 0 ? (
                <button
                  onClick={() => setShowBookingForm(true)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  Book Tickets
                </button>
              ) : (
                <div className="text-center">
                  <p className="text-red-600 font-semibold mb-4">Sold Out</p>
                  <p className="text-gray-600 text-sm">
                    This event is fully booked. Check back for cancellations.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
