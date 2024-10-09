import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BASE_URL } from '../../utils/config';
import Sidebar from './Sidebar'; // Assuming you're still using Sidebar
import 'bootstrap/dist/css/bootstrap.min.css';
import Swal from 'sweetalert2'; // Assuming you're using SweetAlert for alerts
import Header from './Header';
import { FaEdit } from 'react-icons/fa';
import { RiDeleteBin6Fill } from "react-icons/ri";


const TourManagement = () => {
  const [tours, setTours] = useState([]);
  const [error, setError] = useState(null);
  const [newTour, setNewTour] = useState({
    title: '',
    description: '',
    price: 0,
    city: '',
    address: '',
    distance: 0,
    maxGroupSize: 0,
    featured: false,
    photo: '',
  });
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editTourId, setEditTourId] = useState(null);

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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewTour((prevTour) => ({ ...prevTour, [name]: value }));
  };

  const handleAddOrUpdateTour = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('auth_token');
    const newTourData = {
      ...newTour,
      desc: newTour.description,
      reviews: [],
    };

    try {
      if (editTourId) {
        await axios.put(`${BASE_URL}/admin/tour/${editTourId}`, newTourData, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setTours(tours.map((tour) => (tour._id === editTourId ? { ...tour, ...newTour } : tour)));
        Swal.fire('Success', 'Tour updated successfully', 'success');
      } else {
        const response = await axios.post(`${BASE_URL}/admin/tour`, newTourData, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setTours([...tours, response.data.data]);
        Swal.fire('Success', 'Tour added successfully', 'success');
      }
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
      setIsFormVisible(false);
      setEditTourId(null);
    } catch (err) {
      setError('Failed to save tour: ' + err.message);
      Swal.fire('Error', 'Failed to save tour', 'error');
    }
  };

  const handleEdit = (tour) => {
    setNewTour({
      title: tour.title,
      description: tour.desc,
      price: tour.price,
      city: tour.city,
      address: tour.address,
      distance: tour.distance,
      maxGroupSize: tour.maxGroupSize,
      photo: tour.photo,
      featured: tour.featured,
    });
    setEditTourId(tour._id);
    setIsFormVisible(true);
  };

  const handleDelete = async (tourId) => {
    const token = localStorage.getItem('auth_token');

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
      <Header />
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-2">
            <Sidebar />
          </div>

          <div className="col-md-10">
            <div className="py-4">
              <h3 className="text-center mb-4">Manage Tours</h3>
              {error && <div className="alert alert-danger">{error}</div>}

              <div className="d-flex justify-content-between align-items-center mb-3">
                <button className="btn btn-info ms-auto" onClick={() => setIsFormVisible(!isFormVisible)}>
                   {isFormVisible ? 'Cancel' : 'New Tour'}
                </button>
              </div>

              {isFormVisible && (
                <form onSubmit={handleAddOrUpdateTour} className="mb-4">
                  <h4>{editTourId ? 'Edit Tour' : 'Add New Tour'}</h4>
                  <input
                    type="text"
                    className="form-control"
                    name="title"
                    value={newTour.title}
                    onChange={handleInputChange}
                    placeholder="Tour Title"
                    required
                  />
                  <input
                    type="text"
                    className="form-control mt-2"
                    name="city"
                    value={newTour.city}
                    onChange={handleInputChange}
                    placeholder="City"
                    required
                  />
                  <input
                    type="text"
                    className="form-control mt-2"
                    name="address"
                    value={newTour.address}
                    onChange={handleInputChange}
                    placeholder="Address"
                    required
                  />
                  <input
                    type="number"
                    className="form-control mt-2"
                    name="distance"
                    value={newTour.distance}
                    onChange={handleInputChange}
                    placeholder="Distance"
                    required
                  />
                  <input
                    type="number"
                    className="form-control mt-2"
                    name="price"
                    value={newTour.price}
                    onChange={handleInputChange}
                    placeholder="Price"
                    required
                  />
                  <input
                    type="number"
                    className="form-control mt-2"
                    name="maxGroupSize"
                    value={newTour.maxGroupSize}
                    onChange={handleInputChange}
                    placeholder="Max Group Size"
                    required
                  />
                  <textarea
                    className="form-control mt-2"
                    name="description"
                    value={newTour.description}
                    onChange={handleInputChange}
                    placeholder="Tour Description"
                    required
                  />
                  <input
                    type="text"
                    className="form-control mt-2"
                    name="photo"
                    value={newTour.photo}
                    onChange={handleInputChange}
                    placeholder="Tour Photo URL"
                  />
                  <label className="mt-2">
                    Featured:
                    <input
                      type="checkbox"
                      name="featured"
                      checked={newTour.featured}
                      onChange={(e) => setNewTour({ ...newTour, featured: e.target.checked })}
                    />
                  </label>
                  <button type="submit" className="btn btn-success mt-3">
                    {editTourId ? 'Update Tour' : 'Add Tour'}
                  </button>
                </form>
              )}

              <div className="table-responsive">
                <table className="table table-striped table-hover table-bordered">
                  <thead className="thead-dark">
                    <tr>
                      <th>Tour Title</th>
                      <th>City</th>
                      <th>Photo</th>
                      <th>Price</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tours.map((tour) => (
                      <tr key={tour._id}>
                        <td>{tour.title}</td>
                        <td>{tour.city}</td>
                        <td><img src={tour.photo} alt={tour.title} width="100" /></td>
                        <td>${tour.price}</td>
                        <td>
                          <button className="btn btn-outline-success btn-md-3 py-2 ms-auto" onClick={() => handleEdit(tour)}><FaEdit /> Edit</button>&nbsp;&nbsp;&nbsp;
                          <button className="btn btn-outline-danger btn-md-3 py-2 ms-auto" onClick={() => handleDelete(tour._id)}><RiDeleteBin6Fill /> Delete</button>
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

export default TourManagement;
