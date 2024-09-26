import React, { useEffect } from 'react'
import TourCard from '../../shared/TourCard'
import tourData from '../../assets/data/tours'
import { Col } from 'reactstrap'
import useFetch from './../../hooks/useFetch'
import {BASE_URL} from './../../utils/config'
import Aos from "aos";
import "aos/dist/aos.css";

const FeatureTourList = () => {
// TO craete a react hook to add a smooth scroll animation....
useEffect(() => {
    Aos.init({ duration: 2000 });
  }, []);

    const {data:featuredTours,loading,error} = useFetch(`${BASE_URL}/tours/search/getFeaturedTours`)

    // const {data: featuredTours,loading,error} = useFetch(
    //     `${BASE_URL}/tours/search/getFeaturedTours`
    // );
    console.log('Error:', error);
    console.log('Data:', featuredTours);    
  return (
    <>
    {loading && <h4>Loading.......</h4>}
    {error && <h4>{error}</h4>}
    {!loading &&
        !error && 
        featuredTours?.map(tour=>(
                <Col lg='3' md='4' sm='6' className='mb-4' key={tour._id}data-aos="fade-up">
                    <TourCard tour={tour}/>
                </Col>
        ))
    }
    </>
);
};

export default FeatureTourList