
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { BASE_URL } from '../../utils/config';
import Sidebar from './Sidebar';
import 'bootstrap/dist/css/bootstrap.min.css';
import Swal from 'sweetalert2';
import { FaEdit } from 'react-icons/fa';
import { RiAddLine, RiDeleteBin6Fill } from "react-icons/ri";
import { Col } from 'reactstrap';
import '../../styles/tourmanagement.css'

const TourManagement = () => {
  const [tours, setTours] = useState([]);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1); // State for current page
  const [toursPerPage, setToursPerPage] = useState(6); // State for dynamic records per page
  const navigate = useNavigate();

  const fetchTours = async () => {
    try {
      const token = localStorage.getItem('auth_token');
      const response = await axios.get(`${BASE_URL}/admin/tour`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setTours(response.data.data);
    } catch (err) {
      setError('Failed to fetch tours: ' + err.message);
    }
  };

  useEffect(() => {
    fetchTours();
  }, []);

  // Calculate total pages needed
  const totalPages = Math.ceil(tours.length / toursPerPage);

  // Current tours based on current page
  const indexOfLastTour = currentPage * toursPerPage;
  const indexOfFirstTour = indexOfLastTour - toursPerPage;
  const currentTours = tours.slice(indexOfFirstTour, indexOfLastTour);

  // Add handleEdit function for editing the tour
  const handleEdit = (tour) => {
    navigate(`/admin/tour/${tour}`);
  };

  // Add handleDelete function for deleting the tour
  const handleDelete = async (tourId) => {
    const token = localStorage.getItem('auth_token');

    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(`${BASE_URL}/admin/tour/${tourId}`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          setTours(tours.filter((tour) => tour._id !== tourId));
          Swal.fire('Deleted!', 'Tour has been deleted.', 'success');
        } catch (err) {
          setError('Failed to delete tour: ' + err.message);
          Swal.fire('Error', 'Failed to delete tour', 'error');
        }
      }
    });
  };

  return (
    <>
      <div className="container-fluid" style={{ backgroundColor: "#f2edf3" }}>
        <div className="row">
          <Sidebar />
          <div className="col-md-10 mx-auto">
            <div className="py-4">
              <h3 className="text-center mb-4 fw-900">MANAGE &nbsp; TOURS</h3>
              {error && <div className="alert alert-danger">{error}</div>}

              <div className="d-flex justify-content-between align-items-center mb-3">
                <button className="btn btn-outline-warning shadow-sm fs-6 fw-semibold border-2" onClick={() => navigate('/admin/new-tour')}>
                  <RiAddLine /> New Tour
                </button>

                
                {/* Dropdown for selecting records per page */}
                <div className="d-flex justify-content-start mb-3">
                  <label className="me-2 mt-2 fw-semibold ">View: </label>
                  <select
                    id="toursPerPage"
                    className="form-select"
                    style={{ width: "80px" }}
                    value={toursPerPage}
                    onChange={(e) => setToursPerPage(Number(e.target.value))}
                  >
                    <option value="3">3</option>
                    <option value="6">6</option>
                    <option value="9">9</option>
                    <option value="12">12</option>
                  </select>
                </div>
              </div>

              <div className="table-responsive">
                <table className="table table-striped table-hover table-bordered" style={{ fontFamily:"poppins"}}>
                  <thead className="thead-dark text-center">
                    <tr>
                      <th>Tour Title</th>
                      <th>City</th>
                      <th>Photo</th>
                      <th>Price</th>
                      <th>Featured</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody className="thead-dark text-center">
                    {currentTours.map((tour) => (
                      <tr key={tour._id}>
                        <td>{tour.title}</td>
                        <td>{tour.city}</td>
                        <td><img src={tour.photo} alt={tour.title} width="100" /></td>
                        <td>${tour.price}</td>
                        <td>{tour.featured ? 'Yes' : 'No'}</td>
                        <td>
                          <button className="btn btn-outline-success btn-sm py-2 ms-auto" onClick={() => handleEdit(tour._id)}>
                            <FaEdit /> Edit
                          </button>
                          &nbsp;&nbsp;&nbsp;
                          <button className="btn btn-outline-danger btn-sm py-2 ms-auto" onClick={() => handleDelete(tour._id)}>
                            <RiDeleteBin6Fill /> Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Custom Pagination */}
              <Col lg='12'>
                <div className="pagination-outer">
                  <ul className="pagination d-flex align-items-center justify-content-center mt-5 gap-3">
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

                    {[...Array(totalPages).keys()].map((number) => (
                      <li key={number}>
                        <a
                          className={`page-link ${currentPage === number + 1 ? "active" : ""}`}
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
              </Col>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TourManagement;





