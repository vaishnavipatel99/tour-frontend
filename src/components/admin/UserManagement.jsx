import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BASE_URL } from '../../utils/config';
import Sidebar from './Sidebar';
import AdminDashboard from './AdminDashboard';
const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem('auth_token'); // Adjust this to match your token storage

        const response = await axios.get(`${BASE_URL}/users`, {
          headers: {
            Authorization: `Bearer ${token}`, // Set the Authorization header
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
    console.log("Attempting to delete user with ID:", userId);
    try {
      const token = localStorage.getItem('auth_token');
      await axios.delete(`${BASE_URL}/users/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setUsers(users.filter(user => user._id !== userId));
    } catch (err) {
      setError('Failed to delete user: ' + err.message);
    }
  };

  return (
    <>
    {/* <AdminDashboard/> */}
    <div className="user-management">
      <h3>Manage Users</h3>
      {error && <div>{error}</div>}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody >
          {users.map(user => (
            <tr key={user._id}>
              <td>{user.username || 'N/A'}</td>
              <td>{user.email}</td>
              <td>{user.role || 'User'}</td> {/* Assuming the user has a 'role' field */}
              <td>
                <button onClick={() => handleDelete(user._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>

  );
};

export default UserManagement;


