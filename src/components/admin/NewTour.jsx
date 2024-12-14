// import React, { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import { BASE_URL } from '../../utils/config';
// import Swal from 'sweetalert2';
// import Sidebar from './Sidebar';

// const NewTour = () => {
//   const [newTour, setNewTour] = useState({
//     title: '',
//     description: '',
//     price: 0,
//     city: '',
//     address: '',
//     distance: 0,
//     maxGroupSize: 0,
//     featured: false,
//     photo: '',
//   });
//   const [error, setError] = useState(null);
//   const navigate = useNavigate(); 

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setNewTour((prevTour) => ({ ...prevTour, [name]: value }));
//   };

//   const handleAddTour = async (e) => {
//     e.preventDefault();
//     const token = localStorage.getItem('auth_token');
//     const newTourData = {
//       ...newTour,
//       desc: newTour.description,
//       reviews: [],
//     };

//     try {   
//       const response = await axios.post(`${BASE_URL}/admin/new-tour`, newTourData, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });
//       Swal.fire('Success', 'Tour added successfully', 'success');
//       navigate('/admin/tours');
//     } catch (err) {
//       setError('Failed to save tour: ' + err.message);
//       Swal.fire('Error', 'Failed to save tour', 'error');
//     }
//   };

//   return (
//     <div className="container-fluid" style={{ backgroundColor: "#f2edf3" }}>
//         <div className="row">
//           <Sidebar />
//           <div className="col-md-10 mx-auto">
//             <div className="pt-2">
//       <h3 className="pt-5">Add New Tour</h3>
//       {error && <div className="alert alert-danger">{error}</div>}
//       <form onSubmit={handleAddTour} className="mb-4">
//       <div className='col-md-6'>
//         <input
//           type="text"
//           className="form-control"
//           name="title"
//           value={newTour.title}
//           onChange={handleInputChange}
//           placeholder="Tour Title"
//           required
//         />
//         <input
//           type="text"
//           className="form-control mt-2"
//           name="city"
//           value={newTour.city}
//           onChange={handleInputChange}
//           placeholder="City"
//           required
//         />
//         <input
//           type="text"
//           className="form-control mt-2"
//           name="address"
//           value={newTour.address}
//           onChange={handleInputChange}
//           placeholder="Address"
//           required
//         />
//         <input
//           type="number"
//           className="form-control mt-2"
//           name="distance"
//           value={newTour.distance}
//           onChange={handleInputChange}
//           placeholder="Distance"
//           required
//         />
//         <input
//           type="number"
//           className="form-control mt-2"
//           name="price"
//           value={newTour.price}
//           onChange={handleInputChange}
//           placeholder="Price"
//           required
//         />
//         <input
//           type="number"
//           className="form-control mt-2"
//           name="maxGroupSize"
//           value={newTour.maxGroupSize}
//           onChange={handleInputChange}
//           placeholder="Max Group Size"
//           required
//         />
//         <textarea
//           className="form-control mt-2"
//           name="description"
//           value={newTour.description}
//           onChange={handleInputChange}
//           placeholder="Tour Description"
//           required
//         />
//         <input
//           type="text"
//           className="form-control mt-2"
//           name="photo"
//           value={newTour.photo}
//           onChange={handleInputChange}
//           placeholder="Tour Photo URL"
//         />
//         <label className="mt-2">
//           Featured:
//           <input
//             type="checkbox"
//             name="featured"
//             checked={newTour.featured}
//             onChange={(e) => setNewTour({ ...newTour, featured: e.target.checked })}
//           />
//         </label>
//         <button type="submit" className="btn btn-success mt-3">
//           Add Tour
//         </button>
//         </div>
//       </form>
//     </div>
//     </div>
//     </div>
//     </div>
//   );
// };

// export default NewTour;


import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { BASE_URL } from '../../utils/config';
import Swal from 'sweetalert2';
import Sidebar from './Sidebar';
import { IoAdd } from 'react-icons/io5';
import { MdOutlineCancel } from 'react-icons/md';
import { RiAddLargeLine } from "react-icons/ri";

const NewTour = () => {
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
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      Swal.fire('Error', 'You are not logged in. Please log in.', 'error');
      navigate('/login'); 
    }
  }, [navigate]);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewTour((prevTour) => ({ ...prevTour, [name]: value }));
  };

  // Handle form submission
  const handleAddTour = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('auth_token');
    
    // Client-side validation
    if (!newTour.title || newTour.title.length < 3) {
      Swal.fire('Validation Error', 'Tour title must be at least 3 characters long.', 'error');
      return;
    }

    if (!newTour.city) {
      Swal.fire('Validation Error', 'Please enter the city name.', 'error');
      return;
    }

    if (!newTour.address) {
      Swal.fire('Validation Error', 'Please enter the address.', 'error');
      return;
    }

    if (newTour.distance <= 0) {
      Swal.fire('Validation Error', 'Distance must be a positive number.', 'error');
      return;
    }

    if (newTour.price <= 0) {
      Swal.fire('Validation Error', 'Price must be a positive number.', 'error');
      return;
    }

    if (newTour.maxGroupSize <= 0) {
      Swal.fire('Validation Error', 'Max group size must be a positive number.', 'error');
      return;
    }

    if (!newTour.description || newTour.description.length < 20) {
      Swal.fire('Validation Error', 'Tour description must be at least 20 characters long.', 'error');
      return;
    }

    if (!newTour.photo) {
      Swal.fire('Validation Error', 'Please provide a valid photo URL.', 'error');
      return;
    }

    // If validation passes, create new tour data object
    const newTourData = {
      ...newTour,
      desc: newTour.description,
      reviews: [],
    };

    try {
      // Post data to server
      const response = await axios.post(`${BASE_URL}/admin/new-tour`, newTourData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      Swal.fire('Success', 'Tour added successfully!', 'success');
      navigate('/admin/tours');
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to save tour';
      setError('Failed to save tour: ' + errorMessage);
      Swal.fire('Error', errorMessage, 'error');
    }
  };

  const handleCancel = () => {
    navigate('/admin/tours'); 
  };

  return (
    <div className="container-fluid" style={{ backgroundColor: "#f2edf3" }}>
      <div className="row">
        <Sidebar />
        <div className="col-md-10 px-5 mx-auto">
          <div className="pt-2">
            <h4 className="py-4 fw-semibold"><RiAddLargeLine />Add New Tour</h4>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleAddTour} className="mb-4">
              <div className="row">
                <div className="col-md-6">
                
                  {/* Tour Title */}
                  <div className="mb-3">
                    <label htmlFor="title" className="form-label">Tour Title</label>
                    <input
                      type="text"
                      className="form-control border-info-subtle"
                      id="title"
                      name="title"
                      value={newTour.title}
                      onChange={handleInputChange}
                      placeholder="Enter the title of the tour"
                      
                    />
                  </div>
                  
                  {/* City */}
                  <div className="mb-3">
                    <label htmlFor="city" className="form-label">City</label>
                    <input
                      type="text"
                      className="form-control border-info-subtle"
                      id="city"
                      name="city"
                      value={newTour.city}
                      onChange={handleInputChange}
                      placeholder="Enter the city name"
                      
                    />
                  </div>

                  {/* Address */}
                  <div className="mb-3">
                    <label htmlFor="address" className="form-label text-dark">Address</label>
                    <input
                      type="text"
                      className="form-control border-info-subtle"
                      id="address"
                      name="address"
                      value={newTour.address}
                      onChange={handleInputChange}
                      placeholder="Enter the address"
                      
                    />
                  </div>
                  
                  {/* Distance */}
                  <div className="mb-3">
                    <label htmlFor="distance" className="form-label">Distance (km)</label>
                    <input
                      type="number"
                      className="form-control border-info-subtle"
                      id="distance"
                      name="distance"
                      value={newTour.distance}
                      onChange={handleInputChange}
                      placeholder="Enter distance in km"
                      
                    />
                  </div>
                  
                  {/* Price */}
                  <div className="mb-3">
                    <label htmlFor="price" className="form-label">Price</label>
                    <input
                      type="number"
                      className="form-control border-info-subtle"
                      id="price"
                      name="price"
                      value={newTour.price}
                      onChange={handleInputChange}
                      placeholder="Enter price in currency"
                      
                    />
                  </div>

                  {/* Max Group Size */}
                  <div className="mb-3">
                    <label htmlFor="maxGroupSize" className="form-label">Max Group Size</label>
                    <input
                      type="number"
                      className="form-control border-info-subtle"
                      id="maxGroupSize"
                      name="maxGroupSize"
                      value={newTour.maxGroupSize}
                      onChange={handleInputChange}
                      placeholder="Enter maximum group size"
                      
                    />
                  </div>

                  {/* Description */}
                  <div className="mb-3">
                    <label htmlFor="description" className="form-label">Tour Description</label>
                    <textarea
                      className="form-control border-info-subtle"
                      id="description"
                      name="description"
                      value={newTour.description}
                      onChange={handleInputChange}
                      placeholder="Enter a brief description of the tour"
                      
                    />
                  </div>

                  {/* Photo URL */}
                  <div className="mb-3">
                    <label htmlFor="photo" className="form-label">Tour Photo URL</label>
                    <input
                      type="text"
                      className="form-control border-info-subtle"
                      id="photo"
                      name="photo"
                      value={newTour.photo}
                      onChange={handleInputChange}
                      placeholder="Enter the photo URL"
                      
                    />
                  </div>

                  {/* Featured Checkbox */}
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input check border-info-subtle"
                      id="featured"
                      name="featured"
                      checked={newTour.featured}
                      onChange={(e) => setNewTour({ ...newTour, featured: e.target.checked })}
                    />
                    <label className="form-check-label" htmlFor="featured">Featured</label>
                  </div>

                  {/* Submit and Cancel Buttons */}
                  <button type="submit" className="btn btn-outline-success mt-3 form-group">
                    <IoAdd /> Submit
                  </button>&nbsp;&nbsp;&nbsp;
                  <button type="button" className="btn btn-outline-primary mt-3" onClick={handleCancel}>
                    <MdOutlineCancel /> Cancel
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewTour;



