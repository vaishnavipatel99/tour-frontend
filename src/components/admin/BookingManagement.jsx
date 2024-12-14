import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BASE_URL } from '../../utils/config';
import Sidebar from './Sidebar';
import Swal from 'sweetalert2';
import { ImCancelCircle } from "react-icons/im";

const BookingManagement = () => {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1); // State for current page
  const [bookingsPerPage, setBookingsPerPage] = useState(5); // Default number of bookings per page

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

  // Pagination logic
  const totalPages = Math.ceil(bookings.length / bookingsPerPage); // Calculate total pages
  const indexOfLastBooking = currentPage * bookingsPerPage;
  const indexOfFirstBooking = indexOfLastBooking - bookingsPerPage;
  const currentBookings = bookings.slice(indexOfFirstBooking, indexOfLastBooking);

  // Handle change in the number of bookings per page
  const handleBookingsPerPageChange = (e) => {
    setBookingsPerPage(Number(e.target.value)); // Update the state with the selected value
    setCurrentPage(1); // Reset to first page when bookingsPerPage is changed
  };

  return (
    <>
      <div className="container-fluid" style={{backgroundColor:"#f2edf3"}}>
        <div className="row">
          <Sidebar />

          <div className="col-md-10 mx-auto" style={{"font-family":"poppins"}}>
            <div className="py-4">
              <h3 className="text-center mb-5 fw-900">MANAGE &nbsp; BOOKINGS</h3>
                {error && <div className="alert alert-danger">{error}</div>}

                {/* Dropdown for selecting number of bookings per page */}
                <div className="d-flex justify-content-end mb-3">
                  <label className="me-2 mt-2 fw-semibold">View:</label>
                  <select
                    className="form-select w-auto"
                    value={bookingsPerPage}
                    onChange={handleBookingsPerPageChange}
                  >
                    <option value="5">5</option>
                    <option value="10">10</option>
                    <option value="15">15</option>
                    <option value="20">20</option>
                  </select>
                </div>

                <div className="table-responsive">
                  <table className="table table-striped table-hover table-bordered text-center">
                    <thead className="table-header">
                      <tr>
                        <th scope="col">Tour Name</th>
                        <th scope="col">User Email</th>
                        <th scope="col">Contact No</th>
                        <th scope="col">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentBookings.map(booking => (
                        <tr key={booking._id}>
                          <td>{booking.tourName}</td>
                          <td>{booking.userEmail}</td>
                          <td>{booking.phone}</td>
                          <td>
                            <button 
                              className="btn btn-outline-danger btn-sm py-2 ms-auto" 
                              onClick={() => handleDelete(booking._id)}
                            >
                              <ImCancelCircle /> Cancel
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination Component */}
                <div className="pagination-outer mt-4">
                  <ul className="pagination d-flex align-items-center justify-content-center gap-3">
                    {/* Previous Page Button */}
                    <li>
                      <a
                        className="page-link"
                        onClick={() => setCurrentPage(currentPage > 1 ? currentPage - 1 : 1)}
                        style={{ cursor: 'pointer' }}
                      >
                        &laquo;
                      </a>
                    </li>

                    {[...Array(totalPages).keys()].map(number => (
                      <li key={number}>
                        <a
                          className={`page-link ${currentPage === number + 1 ? 'active' : ''}`}
                          onClick={() => setCurrentPage(number + 1)}
                          style={{ cursor: 'pointer' }}
                        >
                          {number + 1}
                        </a>
                      </li>
                    ))}

                    {/* Next Page Button */}
                    <li>
                      <a
                        className="page-link"
                        onClick={() => setCurrentPage(currentPage < totalPages ? currentPage + 1 : totalPages)}
                        style={{ cursor: 'pointer' }}
                      >
                        &raquo;
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
    </>
  );
};

export default BookingManagement;
