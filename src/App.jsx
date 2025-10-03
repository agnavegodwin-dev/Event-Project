import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect, useContext } from 'react';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import EventDetails from './components/EventDetails';
import UserProfile from './components/UserProfile';
import { MyContext } from './ThemeChange';

function App() {
  const [bookings, setBookings] = useState([]);
  const { theme } = useContext(MyContext);

  // Load bookings from localStorage on component mount
  useEffect(() => {
    const savedBookings = localStorage.getItem('eventBookings');
    if (savedBookings) {
      setBookings(JSON.parse(savedBookings));
    }
  }, []);

  // Save bookings to localStorage whenever bookings change
  useEffect(() => {
    localStorage.setItem('eventBookings', JSON.stringify(bookings));
  }, [bookings]);

  const addBooking = (booking) => {
    setBookings(prev => [...prev, booking]);
  };

  return (
    <Router>
      <div className={`min-h-screen transition-colors duration-300 ${
        theme ? 'bg-gray-900' : 'bg-gray-50'
      } ${theme ? 'dark' : ''}`}>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route 
              path="/event/:id" 
              element={<EventDetails onBooking={addBooking} />} 
            />
            <Route 
              path="/profile" 
              element={<UserProfile bookings={bookings} />} 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
