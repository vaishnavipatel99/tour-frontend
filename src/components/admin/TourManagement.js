import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BASE_URL } from '../../utils/config';
import '../../styles/tourmanagement.css';
import Sidebar from './Sidebar';
import AdminDashboard from './AdminDashboard';

const TourManagement = () => {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newTour, setNewTour] = useState({
    title: '',
    description: '',
    price: 0,
    city: '',
    address: '',
    distance: 0,
    maxGroupSize: 0,
    desc: '',
    featured: false,
    photo: '',
  });
  const [editTour, setEditTour] = useState(null);

  // Fetch tours function
  const fetchTours = async () => {
    console.log('Fetching tours...');
    try {
      const token = localStorage.getItem('auth_token');
      const response = await axios.get(`${BASE_URL}/admin/tour`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log(response.data);
      setTours(response.data.data);
    } catch (error) {
      console.error('Error fetching tours:', error);
      setError('Failed to fetch tours');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTours();
  }, []);

  // Handle form input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewTour((prevTour) => ({ ...prevTour, [name]: value }));
  };

  const handleFileChange = (e) => {
    setNewTour((prevTour) => ({ ...prevTour, photo: e.target.files[0] }));
  };

// insert tour
  const handleAddTour = async (e) => {
    e.preventDefault();
  
    const token = localStorage.getItem('auth_token');
    if (!token) {
      console.error('No token found in localStorage');
      setError('Unauthorized access. Please log in again.');
      return;
    }
  
    const newTourData = {
      title: newTour.title,
      city: newTour.city,
      address: newTour.address,
      distance: newTour.distance,
      price: newTour.price,
      maxGroupSize: newTour.maxGroupSize,
      desc: newTour.description, 
      reviews: [],
      photo: newTour.photo,
      featured: newTour.featured,
    };
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    try {
      const response = await axios.post(`${BASE_URL}/admin/tour`, newTourData, config);
      console.log('Tour added:', response.data);
      setTours([...tours, response.data.data]); // Update state with new tour
      // Reset form after success
      setNewTour({
        title: '',
        description: '',
        price: 0,
        city: '',
        address: '',
        distance: 0,
        maxGroupSize: 0,
        photo: '',
        featured: false,
      });
    } catch (error) {
      console.error('Error adding tour:', error.response ? error.response.data : error.message);
      setError('Failed to add tour');
    }
  };
  
//update tour
  const handleEditTour = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('auth_token');
    if (!token) {
      console.error('No token found in localStorage');
      setError('Unauthorized access. Please log in again.');
      return;
    }
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    try {
      const response = await axios.put(`${BASE_URL}/admin/tour/${editTour._id}`, editTour, config);
      const updatedTour = response.data.data;
      console.log('Updated tour:', updatedTour);

      // Update the tours state
      setTours((prevTours) =>
        prevTours.map((tour) => (tour._id === updatedTour._id ? updatedTour : tour))
      );

      // Fetch the updated list of tours to ensure UI reflects changes
      await fetchTours();

      setEditTour(null); // Reset edit mode
    } catch (error) {
      console.error('Error updating tour:', error.response ? error.response.data : error.message);
      setError('Failed to update tour');
    }

    console.log('Editing tour:', editTour);
  };

  // Delete a tour
  const handleDelete = async (tourId) => {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      console.error('No token found in localStorage');
      setError('Unauthorized access. Please log in again.');
      return;
    }
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    try {
      await axios.delete(`${BASE_URL}/admin/tour/${tourId}`, config);
      setTours(tours.filter((tour) => tour._id !== tourId));
    } catch (error) {
      console.error('Error deleting tour:', error);
      setError('Failed to delete tour');
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (<>
      {/* <Sidebar/> */}
      <AdminDashboard/>
    <div className="tour-management">
      <h3>Manage Tours</h3>
      <form onSubmit={handleAddTour} className='tourForm'>
        <h4>Add New Tour</h4>
        <input type="text" name="title" value={newTour.title} onChange={handleInputChange} placeholder="Tour Title" required />
        <input type="text" name="city" value={newTour.city} onChange={handleInputChange} placeholder="City" required />
        <input type="text" name="address" value={newTour.address} onChange={handleInputChange} placeholder="Address" required />
        <input type="number" name="distance" value={newTour.distance} onChange={handleInputChange} placeholder="Distance" required />
        <input type="number" name="price" value={newTour.price} onChange={handleInputChange} placeholder="Price" required />
        <input type="number" name="maxGroupSize" value={newTour.maxGroupSize} onChange={handleInputChange} placeholder="Max Group Size" required />
        <textarea name="description" value={newTour.description} onChange={handleInputChange} placeholder="Tour Description" required />
        <input type="text" name="photo" value={newTour.photo} onChange={handleInputChange} placeholder="Tour photo" />
        {/* <input type="file" name="photo" onChange={(e) => setNewTour({ ...newTour, photo: e.target.files[0] })} /> */}
        <label>
          Featured:
          <input type="checkbox" name="featured" checked={newTour.featured} onChange={(e) => setNewTour({ ...newTour, featured: e.target.checked })} />
        </label>
        <button type="submit">Add Tour</button>
      </form>

      {editTour && (
        <form onSubmit={handleEditTour} className='tourForm'>
          <h4>Edit Tour</h4>
          <input type="text" name="title" value={editTour.title} onChange={(e) => setEditTour({ ...editTour, title: e.target.value })} placeholder="Tour Title" required />
          <input type="text" name="city" value={editTour.city} onChange={(e) => setEditTour({ ...editTour, city: e.target.value })} placeholder="City" required />
          <input type="text" name="address" value={editTour.address} onChange={(e) => setEditTour({ ...editTour, address: e.target.value })} placeholder="Address" required />
          <input type="number" name="distance" value={editTour.distance} onChange={(e) => setEditTour({ ...editTour, distance: e.target.value })} placeholder="Distance" required />
          <input type="number" name="price" value={editTour.price} onChange={(e) => setEditTour({ ...editTour, price: e.target.value })} placeholder="Price" required />
          <input type="number" name="maxGroupSize" value={editTour.maxGroupSize} onChange={(e) => setEditTour({ ...editTour, maxGroupSize: e.target.value })} placeholder="Max Group Size" required />
          <textarea name="description" value={editTour.description} onChange={(e) => setEditTour({ ...editTour, description: e.target.value })} placeholder="Tour Description" required />
          <textarea name="photo" value={editTour.photo} onChange={(e) => setEditTour({ ...editTour, photo: e.target.value })} placeholder="Tour photo" required />
          {/* <input type="file" name="photo" onChange={handleFileChange} /> */}
          <label>
            Featured:
            <input type="checkbox" name="featured" checked={editTour.featured} onChange={(e) => setEditTour({ ...editTour, featured: e.target.checked })} />
          </label>
          <button type="submit">Update Tour</button>
        </form>
      )}

      <h4>Existing Tours</h4>
      <ul>
        {tours.map((tour) => (
          <li key={tour._id}>
            <h5>{tour.title}</h5>
            <button onClick={() => setEditTour(tour)}>Edit</button>
            <button onClick={() => handleDelete(tour._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
    </>

  );
};

export default TourManagement;
