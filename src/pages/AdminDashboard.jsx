import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [tours, setTours] = useState([]);

  useEffect(() => {
    const fetchTours = async () => {
      const { data } = await axios.get('http://localhost:4000/api/v1/tours', {
        headers: { Authorization: localStorage.getItem('adminToken') },
      });
      setTours(data);
    };

    fetchTours();
  }, []);

  return (
    <div>
      <h1>Admin Dashboard</h1>
      {/* <ul>
        {tours.map((tour) => (
          <li key={tour._id}>{tour.title}</li>
        ))}
      </ul> */}
    </div>
  );
};

export default AdminDashboard;
