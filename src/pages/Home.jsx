import React from 'react'
import '../styles/Home.css'

import { Container,Row,Col } from 'reactstrap'
import heroImg from '../assets/images/hero-img01.jpg'
import heroImg02 from '../assets/images/hero-img02.jpg'
import heroVideo from '../assets/images/hero-video.mp4'
import worldImg from '../assets/images/world.png'
import experienceImg from '../assets/images/experience.png'

import Subtitle from '../shared/subtitle'

import SearchBar from '../shared/SearchBar'
import ServiceList from '../services/ServiceList'
import FeaturedTourList from '../components/Featured-tours/FeaturedTourList'
import MasonryImagesGallery from '../components/Image-gallery/MasonryImagesGallery'
import Testimonials from '../components/Testimonial/Testimonials'
import Newsletter from '../shared/Newsletter'


const Home = () => {
  return (
  <>
    {/*--------------hero section start---------- */}
    <section>
    <Container>
      <Row>
        <Col lg='6'>
          <div className="hero_content">
            <div className="hero_subtitle d-flex align-items-center ">  
              <Subtitle subtitle={'Know Before you Go'}/>
              <img src={worldImg} alt=''/>
            </div>
            <h1>Traveling Opens The Door To Creating<span className='highlight'> Memories</span></h1>
            <p>Stay informed with our expert travel tips, packing guides, and safety advice. We provide you with the essential information you need to make your trip smooth and enjoyable. From visa requirements to local customs, we've got all the details covered.</p>          
          </div>
        </Col>
        <Col lg='2'>
          <div className='hero_img-box'>
            <img src={heroImg} alt='' />
          </div>
         </Col>
         <Col lg='2'>
          <div className='hero_img-box hero_video-box mt-4'>
            <video src={heroVideo} alt=''controls />
          </div>
         </Col>
         <Col lg='2'>
          <div className='hero_img-box mt-5'>
            <img src={heroImg02} alt='' />
          </div>
         </Col>
         <SearchBar />
      </Row>
    </Container>
    </section>
    {/*----------------hero section start---------------- */}
    <section>
      <Container>
        <Row>
          <Col lg='3'>
            <h5 className='services_subtitle'>What we server</h5>
            <h2 className='services_title'>We Offer Our Best Services</h2>
          </Col>
          <ServiceList/>
        </Row>
      </Container>
    </section>
    {/*-------------------featured tour section start------------- */}
    <section>
      <Container>
            <Row>
              <Col lg='12'className='mb-5'>
                <Subtitle subtitle={'Explore'}/>
                <h2 className='featured_tour-title'>Our Featured Tours</h2>
              </Col>
              <FeaturedTourList />
            </Row>
      </Container>
    </section>
    {/*-----------------experience section start---------------- */}
    <section>
      <Container>   
        <Row>
          <Col lg='6'>
            <div className="experience_content">
              <Subtitle subtitle={'Experience'}/>
              <h2>With Our All Experience <br/>We Will Serve You</h2>
              <p>At travel world we pride ourselves on our extensive experience in the tourism industry.With years of dedicated service, we are committed to providing you with unforgettable travel experiences tailored to your unique preferences.<br/>
              Our knowledgeable team is here to assist you every step of the way, ensuring that your journey is seamless and enjoyable.Let us serve you with our passion for travel and our commitment to excellence. Your adventure awaits!</p>
            </div>
            <div className="counter_wrapper d-flex align-items-center gap-5">
              <div className="counter_box">
                <span>12k+</span>
                <h6>Successful Trip</h6>
              </div>
              <div className="counter_box">
                <span>2k+</span>
                <h6>Regular clients</h6>
              </div>
              <div className="counter_box">
                <span>15</span>
                <h6>Year experience</h6>
              </div>
             </div>
          </Col>
          <Col lg='6'>
              <div className="experience_img">
                <img src={experienceImg} alt=""/>
              </div>
              </Col>
        </Row>
      </Container>
    </section>
    {/*---------------------gallery section start------------ */}
    <section>
      <Container>
        <Row>
          <Col lg='12'>
            <Subtitle  subtitle={'Gallery'}/>
            <h2 className='gallery_title'>Visit Our Customers Toure Gallery</h2>
          </Col>
          <Col lg='12'>
            <MasonryImagesGallery/>
          </Col>
        </Row>
      </Container>
    </section>
    {/*------------testimonial section start--------- */}
    <section>
      <Container>
        <Row>
          <Col lg='12'>
            <Subtitle subtitle={'Fans Love'}/>
            <h2 className="testimonial_title">What Our Fans Say About Us</h2>
          <Col lg='12'>
            <Testimonials/> 
          </Col>
          </Col>
        </Row>
      </Container>
    </section>
    <Newsletter/>
  </>
  )
}

export default Home