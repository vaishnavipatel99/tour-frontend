import React, { useEffect, useRef } from 'react';
import './search-bar.css';
import { Col, Form, FormGroup } from 'reactstrap';
import { BASE_URL } from './../utils/config';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import Aos from 'aos'
import 'aos/dist/aos.css'

const SearchBar = () => {
    // TO craete a react hook to add a smooth scroll animation....

    useEffect(() => {
      Aos.init({duration: 2000})
    }, [])
  
  const locationRef = useRef('');
  const distanceRef = useRef(0);
  const maxGroupSizeRef = useRef(0);
  const navigate = useNavigate();

  const searchHandler = async (e) => {
    e.preventDefault(); // prevent default form submission behavior

    const location = locationRef.current.value.trim();
    const distance = parseInt(distanceRef.current.value);
    const maxGroupSize = parseInt(maxGroupSizeRef.current.value);

    // Ensure the fields are filled
    if (!location || isNaN(distance) || isNaN(maxGroupSize)) {
      // return alert('All fields are required and should be valid!');
      return Swal.fire({
        icon: 'error',
        title: 'Invalid details',
        text: 'All fields are required',
      });
    }

    console.log(`Searching for: Location=${location}, Distance=${distance}, MaxGroupSize=${maxGroupSize}`);

    try {
      const res = await fetch(
        `${BASE_URL}/tours/search/getTourBySearch?city=${location}&distance=${distance}&maxGroupSize=${maxGroupSize}`
      );

      if (!res.ok) {
        // throw new Error('Failed to fetch tours');
        return Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Something went wrong during the search. Please try again.',
        });
      }

      const result = await res.json();

      if (!result || result.data.length === 0) {
        // alert('No tours found matching the criteria.');
        return Swal.fire({
          icon: 'info',
          title: 'No Tours Found',
          text: `No tours found for your search in ${location} with a distance of ${distance} km and a group size of ${maxGroupSize}.`,
        });

      }


      // Pass the result data as state to the search results page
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
      <div className="search_bar">
        <Form onSubmit={searchHandler} className="d-flex align-items-center gap-4">
          <FormGroup className="d-flex gap-3 form_group form_group-fast">
            <span>
              <i className="ri-map-pin-line"></i>
            </span>
            <div>
              <h6>Location</h6>
              <input type="text" placeholder="Where are you going" ref={locationRef} />
            </div>
          </FormGroup>

          <FormGroup className="d-flex gap-3 form_group form_group-fast">
            <span>
              <i className="ri-map-pin-time-line"></i>
            </span>
            <div>
              <h6>Distance</h6>
              <input type="number" placeholder="Distance k/m" ref={distanceRef} />
            </div>
          </FormGroup>

          <FormGroup className="d-flex gap-3 form_group form_group-last">
            <span>
              <i className="ri-group-line"></i>
            </span>
            <div>
              <h6>Max People</h6>
              <input type="number" placeholder="0" ref={maxGroupSizeRef} />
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
