import React, { useEffect, useRef } from 'react';
import './search-bar.css';
import { Col, Form, FormGroup } from 'reactstrap';
import { BASE_URL } from './../utils/config';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import Aos from 'aos';
import 'aos/dist/aos.css';

// Importing react-icons
import { FaMapMarkerAlt, FaRoute, FaUsers } from 'react-icons/fa';

const SearchBar = () => {
  useEffect(() => {
    Aos.init({ duration: 2000 });
  }, []);

  const locationRef = useRef('');
  const distanceRef = useRef(0);
  const maxGroupSizeRef = useRef(0);
  const navigate = useNavigate();

  const searchHandler = async (e) => {
    e.preventDefault();

    const location = locationRef.current.value.trim();
    const distance = parseInt(distanceRef.current.value);
    const maxGroupSize = parseInt(maxGroupSizeRef.current.value);

    if (!location || isNaN(distance) || isNaN(maxGroupSize)) {
      return Swal.fire({
        icon: 'error',
        title: 'Invalid details',
        text: 'All fields are required',
      });
    }

    try {
      const res = await fetch(
        `${BASE_URL}/tours/search/getTourBySearch?city=${location}&distance=${distance}&maxGroupSize=${maxGroupSize}`
      );

      if (!res.ok) {
        return Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Something went wrong during the search. Please try again.',
        });
      }

      const result = await res.json();

      if (!result || result.data.length === 0) {
        return Swal.fire({
          icon: 'info',
          title: 'No Tours Found',
          text: `No tours found for your search in ${location} with a distance of ${distance} km and a group size of ${maxGroupSize}.`,
        });
      }

      navigate(`/tours/search`, { state: result.data });
    } catch (error) {
      console.error(error.message);
      Swal.fire({
        icon: 'error',
        title: 'Search Failed',
        text: 'An error occurred while searching. Please try again later.',
      });
    }
  };

  return (
    <Col lg="12">
      <div className="search_bar" data-aos="fade-up">
        <Form onSubmit={searchHandler} className="d-flex flex-column flex-md-row align-items-center gap-3">
          <FormGroup className="d-flex flex-column flex-md-row align-items-center gap-3 form_group">
            <span>
              <FaMapMarkerAlt />
            </span>
            <div>
              <h6>Location</h6>
              <input type="text" placeholder="Where are you going" ref={locationRef} className="form-control" />
            </div>
          </FormGroup>

          <FormGroup className="d-flex flex-column flex-md-row align-items-center gap-3 form_group">
            <span>
              <FaRoute />
            </span>
            <div>
              <h6>Distance</h6>
              <input type="number" placeholder="Distance (km)" ref={distanceRef} className="form-control" />
            </div>
          </FormGroup>

          <FormGroup className="d-flex flex-column flex-md-row align-items-center gap-3 form_group">
            <span>
              <FaUsers />
            </span>
            <div>
              <h6>Max People</h6>
              <input type="number" placeholder="Max People" ref={maxGroupSizeRef} className="form-control" />
            </div>
          </FormGroup>

          <button type="submit" className="search__icon">
            <i className="ri-search-line"></i>
          </button>
        </Form>
      </div>
    </Col>
  );
};

export default SearchBar;
