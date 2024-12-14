import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { BASE_URL } from "../../utils/config";
import Swal from "sweetalert2";
import Sidebar from "./Sidebar";
import "bootstrap/dist/css/bootstrap.min.css";
import { MdOutlineCancel } from "react-icons/md";
import { FaEdit, FaRegEdit } from "react-icons/fa";

const UpdateTour = () => {
  const { id } = useParams(); // Get the tour ID from URL
  const navigate = useNavigate();
  const [tourData, setTourData] = useState({
    title: "",
    desc: "",
    price: 0,
    city: "",
    address: "",
    distance: 0,
    maxGroupSize: 0,
    featured: false,
    photo: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all tours and filter by the specific ID
  useEffect(() => {
    const fetchTour = async () => {
      const token = localStorage.getItem("auth_token");
      try {
        const response = await axios.get(`${BASE_URL}/admin/tour`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        // Filter the tour based on the ID from URL
        const filteredTour = response.data.data.find((tour) => tour._id === id);

        if (filteredTour) {
          setTourData(filteredTour);
        } else {
          setError("Tour data not found");
        }

        setLoading(false);
      } catch (err) {
        setError("Failed to load tour data: " + err.message);
        setLoading(false);
      }
    };

    fetchTour();
  }, [id]);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setTourData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };


  const validateForm = () => {
    if (!tourData.title.trim()) {
      Swal.fire("Error", "Tour title is required", "error");
      return false;
    }
    if (!tourData.city.trim()) {
      Swal.fire("Error", "City is required", "error");
      return false;
    }
    if (!tourData.address.trim()) {
      Swal.fire("Error", "Address is required", "error");
      return false;
    }
    if (tourData.distance <= 0) {
      Swal.fire("Error", "Distance should be greater than 0", "error");
      return false;
    }
    if (tourData.price <= 0) {
      Swal.fire("Error", "Price should be greater than 0", "error");
      return false;
    }
    if (tourData.maxGroupSize <= 0) {
      Swal.fire("Error", "Max group size should be greater than 0", "error");
      return false;
    }
    if (!tourData.desc.trim()) {
      Swal.fire("Error", "Description is required", "error");
      return false;
    }
    if (!tourData.photo.trim()) {
      Swal.fire("Error", "Photo URL is required", "error");
      return false;
    }
    return true;
  };

  // Handle form submission for updating the tour
  const handleUpdateTour = async (e) => {
    e.preventDefault();

    // form validdation
    if (!validateForm()) {
      return; 
    }

    const token = localStorage.getItem("auth_token");
    try {
      await axios.put(`${BASE_URL}/admin/tour/${id}`, tourData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      Swal.fire("Success", "Tour updated successfully!", "success");
      navigate("/admin/tours"); 
    } catch (err) {
      setError("Failed to update tour: " + err.message);
      Swal.fire("Error", "Failed to update tour", "error");
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  const handleCancel = () => {
    navigate("/admin/tours");
  };

  return (
    <div className="container-fluid" style={{ backgroundColor: "#f2edf3" }}>
      <div className="row">
        <Sidebar />
        <div className="col-md-10 px-5 mx-auto">
          <div className="pt-2">
            <h4 className="py-3 fw-semibold">
              <FaEdit />&nbsp;
              Update Tour
            </h4>
            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleUpdateTour} className="mb-4">
              <div className="row">
                <div className="col-md-6">
                  {/* Tour Title */}
                  <div className="mb-3">
                    <label className="form-label" htmlFor="title">
                      Tour Title
                    </label>
                    <input
                      type="text"
                      name="title"
                      className="form-control border-info-subtle"
                      value={tourData.title}
                      onChange={handleChange}
                    />
                  </div>
                  {/* City */}
                  <div className="mb-3">
                    <label className="form-label">City</label>
                    <input
                      type="text"
                      name="city"
                      className="form-control border-info-subtle"
                      value={tourData.city}
                      onChange={handleChange}
                    />
                  </div>
                  {/* Address */}
                  <div className="mb-3">
                    <label className="form-label">Address</label>
                    <input
                      type="text"
                      name="address"
                      className="form-control border-info-subtle"
                      value={tourData.address}
                      onChange={handleChange}
                    />
                  </div>
                  {/* Distance */}
                  <div className="mb-3">
                    <label className="form-label">Distance (km)</label>
                    <input
                      type="number"
                      name="distance"
                      className="form-control border-info-subtle"
                      value={tourData.distance}
                      onChange={handleChange}
                    />
                  </div>
                  {/* Price */}
                  <div className="mb-3">
                    <label className="form-label">Price ($)</label>
                    <input
                      type="number"
                      name="price"
                      className="form-control border-info-subtle"
                      value={tourData.price}
                      onChange={handleChange}
                    />
                  </div>
                  {/* Max Group Size */}
                  <div className="mb-3">
                    <label className="form-label">Max Group Size</label>
                    <input
                      type="number"
                      name="maxGroupSize"
                      className="form-control border-info-subtle"
                      value={tourData.maxGroupSize}
                      onChange={handleChange}
                    />
                  </div>
                  {/* Description */}
                  <div className="mb-3">
                    <label className="form-label">Tour Description</label>
                    <textarea
                      name="desc"
                      className="form-control border-info-subtle"
                      value={tourData.desc}
                      onChange={handleChange}
                      rows="3"
                    />
                  </div>
                  {/* Photo URL */}
                  <div className="mb-3">
                    <label className="form-label">Tour Photo URL</label>
                    <input
                      type="text"
                      name="photo"
                      className="form-control border-info-subtle"
                      value={tourData.photo}
                      onChange={handleChange}
                    />
                  </div>
                  {/* Featured Checkbox */}
                  <div className="form-check mt-3">
                    <input
                      type="checkbox"
                      className="form-check-input border-info-subtle"
                      name="featured"
                      checked={tourData.featured}
                      onChange={handleChange}
                    />
                    <label className="form-check-label">Featured</label>
                  </div>
                  {/* Submit and Cancel Buttons */}
                  <button
                    type="submit"
                    className="btn btn-outline-success mt-4  form-group"
                  >
                    <FaRegEdit /> &nbsp;Update
                  </button>
                  &nbsp;&nbsp;&nbsp;
                  <button
                    type="button"
                    className="btn btn-outline-primary mt-4"
                    onClick={handleCancel}
                  >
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

export default UpdateTour;
