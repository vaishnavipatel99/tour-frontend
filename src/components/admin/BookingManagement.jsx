import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BASE_URL } from '../../utils/config';
import Sidebar from './Sidebar';
import Header from './Header';
import Swal from 'sweetalert2'; // Import SweetAlert2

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
        setBookings(response.data.data); // Adjust according to your response structure
      } catch (err) {
        setError('Failed to fetch bookings: ' + err.message);
      }
    };

    fetchBookings();
  }, []);

  const handleDelete = async (bookingId) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, cancel it!',
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const token = localStorage.getItem('auth_token');
          await axios.delete(`${BASE_URL}/admin/bookings/${bookingId}`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          setBookings(bookings.filter(booking => booking._id !== bookingId));
          Swal.fire('Cancelled!', 'Your booking has been cancelled.', 'success');
        } catch (err) {
          setError('Failed to delete booking: ' + err.message);
          Swal.fire('Error', 'Failed to cancel booking', 'error');
        }
      }
    });
  };

  return (
    <>
      <Header />
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-2">
            <Sidebar />
          </div>
          <div className="col-md-10">
            <div className="py-4">
              <div className="text-center mb-4">
                <h3>Manage Bookings</h3>
                {error && <div className="alert alert-danger">{error}</div>}

                <div className="table-responsive">
                  <table className="table table-striped table-hover table-bordered table-light">
                    <thead className="table-header"> {/* Add a custom class if needed */}
                      <tr>
                        <th scope="col">Tour Name</th>
                        <th scope="col">User Email</th>
                        <th scope="col">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map(booking => (
                        <tr key={booking._id}>
                          <td>{booking.tourName}</td>
                          <td>{booking.userEmail}</td>
                          <td>
                            <button 
                              className="btn btn-outline-danger btn-md-3 py-2 ms-auto" 
                              onClick={() => handleDelete(booking._id)}
                            >
                              Cancel Booking
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookingManagement;
