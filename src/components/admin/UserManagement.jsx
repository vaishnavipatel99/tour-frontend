import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BASE_URL } from '../../utils/config';
import Sidebar from './Sidebar'; // Assuming you're still using Sidebar
import 'bootstrap/dist/css/bootstrap.min.css';
import Swal from 'sweetalert2'; 
import { RiDeleteBin6Fill } from "react-icons/ri";

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1); // State for current page
  const [usersPerPage, setUsersPerPage] = useState(6); // Set the number of users per page, default is 6

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem('auth_token');

        const response = await axios.get(`${BASE_URL}/users`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUsers(response.data);
      } catch (err) {
        setError('Failed to fetch users: ' + err.message);
      }
    };

    fetchUsers();
  }, []);

  const handleDelete = async (userId) => {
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
          const token = localStorage.getItem('auth_token');
          await axios.delete(`${BASE_URL}/users/${userId}`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          setUsers(users.filter(user => user._id !== userId));
          Swal.fire('Deleted!', 'User has been deleted.', 'success');
        } catch (err) {
          setError('Failed to delete user: ' + err.message);
          Swal.fire('Error', 'Failed to delete user', 'error');
        }
      }
    });
  };

  // Pagination logic
  const totalPages = Math.ceil(users.length / usersPerPage); // Calculate total pages
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);

  // Handle change in the number of users per page
  const handleUsersPerPageChange = (e) => {
    setUsersPerPage(Number(e.target.value)); // Update the state with the selected value
    setCurrentPage(1); // Reset to first page when usersPerPage is changed
  };

  return (
    <>
      <div className="container-fluid" style={{"font-family":"poppins", backgroundColor:"#f2edf3"}}>
        <div className="row">
          <Sidebar />

          <div className="col-md-10 mx-auto">
            <div className="py-4">
              <h3 className="text-center mb-5 fw-900">MANAGE &nbsp; USERS</h3>
              {error && <div className="alert alert-danger">{error}</div>}

              {/* Dropdown for selecting number of users per page */}
              <div className="d-flex justify-content-end mb-3">
                <label className="me-2 mt-2 fw-semibold">View:</label>
                <select
                  className="form-select w-auto"
                  value={usersPerPage}
                  onChange={handleUsersPerPageChange}
                >
                  <option value="5">5</option>
                  <option value="10">10</option>
                  <option value="15">15</option>
                  <option value="20">20</option>
                </select>
              </div>

              <div className="table-responsive">
                <table className="table table-striped table-hover table-bordered text-center">
                  <thead className="thead-dark">
                    <tr>
                      <th scope="col">Name</th>
                      <th scope="col">Email</th>
                      <th scope="col">Role</th>
                      <th scope="col">Actions</th>
                    </tr>
                  </thead>
                  <tbody> 
                    {currentUsers.map(user => (
                      <tr key={user._id}>
                        <td>{user.username || 'N/A'}</td>
                        <td>{user.email}</td>
                        <td>{user.role || 'User'}</td>
                        <td>
                          <button
                            className="btn btn-sm py-2 ms-auto btn-outline-danger"
                            onClick={() => handleDelete(user._id)}
                          >
                            <RiDeleteBin6Fill /> Delete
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

export default UserManagement;
