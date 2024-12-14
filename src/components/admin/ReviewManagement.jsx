import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BASE_URL } from '../../utils/config';
import Sidebar from './Sidebar';
import Swal from 'sweetalert2';
import { RiDeleteBin6Fill } from 'react-icons/ri';

const ReviewManagement = () => {
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [reviewsPerPage, setReviewsPerPage] = useState(7); // Default number of reviews per page
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const token = localStorage.getItem('auth_token');
        const response = await axios.get(`${BASE_URL}/admin/reviews`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setReviews(response.data.data);
        setTotalPages(Math.ceil(response.data.data.length / reviewsPerPage)); // Calculate total pages
      } catch (err) {
        setError('Failed to fetch reviews: ' + err.message);
      }
    };

    fetchReviews();
  }, [reviewsPerPage]); // Re-fetch reviews when reviewsPerPage changes

  const handleDelete = async (reviewId) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const token = localStorage.getItem('auth_token');
          await axios.delete(`${BASE_URL}/admin/reviews/${reviewId}`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          setReviews(reviews.filter((review) => review._id !== reviewId));
          Swal.fire('Deleted!', 'The review has been deleted.', 'success');
        } catch (err) {
          setError('Failed to delete review: ' + err.message);
          Swal.fire('Error', 'Failed to delete review', 'error');
        }
      }
    });
  };

  // Get current reviews to display based on current page
  const indexOfLastReview = currentPage * reviewsPerPage;
  const indexOfFirstReview = indexOfLastReview - reviewsPerPage;
  const currentReviews = reviews.slice(indexOfFirstReview, indexOfLastReview);

  return (
    <>
      <div className="container-fluid" style={{ backgroundColor: "#f2edf3" }}>
        <div className="row">
          <Sidebar />
          <div className="col-md-10 mx-auto" style={{ fontFamily: "Poppins" }}>
            <div className="py-4">
              <div className="text-center mb-4">
                <h3 className="text-center mb-5 fw-900">MANAGE &nbsp; REVIEWS</h3>
                {error && <div className="alert alert-danger">{error}</div>}

                {/* Dropdown for selecting reviews per page */}
                <div className="d-flex justify-content-end mb-3">
                  <label className="me-2 mt-2 fw-semibold">View:</label>
                  <select
                    className="form-select"
                    style={{ width: "80px" }}
                    value={reviewsPerPage}
                    onChange={(e) => {
                      setCurrentPage(1);
                      setReviewsPerPage(Number(e.target.value));
                    }}
                  >
                    <option value="5">5</option>
                    <option value="7">7</option>
                    <option value="10">10</option>
                    <option value="15">15</option>
                    <option value="20">20</option>
                  </select>
                </div>

                <div className="table-responsive">
                  <table className="table table-striped table-hover table-bordered table-responsive table-auto text-center">
                    <thead className="table-header">
                      <tr>
                        <th scope="col">Review</th>
                        <th scope="col">Rating</th>
                        <th scope="col">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentReviews.map((review) => (
                        <tr key={review._id}>
                          <td>{review.reviewText}</td>
                          <td>{review.rating}</td>
                          <td>
                            <button
                              className="btn btn-outline-danger btn-md-3 py-2 ms-auto"
                              onClick={() => handleDelete(review._id)}
                            >
                              <RiDeleteBin6Fill /> Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="pagination-outer ">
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
      </div>
    </>
  );
};

export default ReviewManagement;
