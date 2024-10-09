import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BASE_URL } from '../../utils/config';
import Sidebar from './Sidebar'; // Assuming you're still using Sidebar
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './Header';
import Swal from 'sweetalert2'; 
import { RiDeleteBin6Fill } from "react-icons/ri";


const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);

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
    // SweetAlert2 confirmation prompt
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

  return (
    <>
      <Header />
      <div className="container-fluid">
        <div className="row">
          {/* Sidebar Component */}
          <div className="col-md-2">
            <Sidebar />
          </div>

          {/* Main Content for User Management */}
          <div className="col-md-10">
            <div className="py-4">
              <h3 className="text-center mb-4">Manage Users</h3>
              {error && <div className="alert alert-danger">{error}</div>}

              {/* Table wrapped inside a responsive container */}
              <div className="table-responsive">
                <table className="table table-striped table-hover table-bordered table-auto">
                  <thead className="thead-dark">
                    <tr>
                      <th scope="col">Name</th>
                      <th scope="col">Email</th>
                      <th scope="col">Role</th>
                      <th scope="col">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(user => (
                      <tr key={user._id}>
                        <td>{user.username || 'N/A'}</td>
                        <td>{user.email}</td>
                        <td>{user.role || 'User'}</td>
                        <td>
                          <button
                            className="btn btn-md-3 py-2 ms-auto btn-outline-danger"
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
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserManagement;
