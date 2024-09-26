import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BASE_URL } from '../../utils/config';
import Sidebar from './Sidebar';
import AdminDashboard from './AdminDashboard';

const BookingManagement = () => {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem('auth_token');
        const response = await axios.get(`${BASE_URL}/admin/bookings`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setBookings(response.data.data); // Assuming the data comes in this structure
      } catch (err) {
        setError('Failed to fetch bookings: ' + err.message);
      }
    };

    fetchBookings();
  }, []);

  const handleDelete = async (bookingId) => {
    try {
      const token = localStorage.getItem('auth_token');
      await axios.delete(`${BASE_URL}/admin/bookings/${bookingId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setBookings(bookings.filter(booking => booking._id !== bookingId));
    } catch (err) {
      setError('Failed to delete booking: ' + err.message);
    }
  };

  return (
    <>
    <AdminDashboard/>
    <div className="manage-bookings">
      <h3>Manage Bookings</h3>
      {error && <div>{error}</div>}
      <ul>
        {bookings.map(booking => (
          <li key={booking._id}>
            <span>{booking.tourName} - {booking.userEmail}</span>
            <button onClick={() => handleDelete(booking._id)}>Cancle Booking</button>
          </li>
        ))}
      </ul>
    </div>
    </>
  );
};


export default BookingManagement