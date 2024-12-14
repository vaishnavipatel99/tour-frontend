import React, { useEffect } from 'react';
import '../styles/home.css';
import { Container, Row, Col } from 'reactstrap';
import heroImg01 from '../assets/images/hero-img01.jpg'
import heroImg02 from '../assets/images/hero-img02.jpg'
import heroVideo from '../assets/images/hero-video1.mp4'
import worldImg from '../assets/images/world.png'
import experienceImg from '../assets/images/experience.png'
import Subtitle from './../shared/Subtitle'
import SearchBar from '../shared/SearchBar';
import ServiceList from '../services/ServiceList';
import FeatureTourList from '../components/featured-tours/FeatureTourList';
import MasonryImagesGallery from '../components/image-gallery/MasonryImagesGallery';
import Testimonials from '../components/Testimonial/Testimonials';
import NewsLetter from '../shared/NewsLetter';
import Aos from "aos";
import "aos/dist/aos.css";
import AboutUs from './About';

const Home = () => {
  // To create a React hook to add a smooth scroll animation
  useEffect(() => {
    Aos.init({ duration: 2000 });
  }, []);

  return <>
    {/* hero section start */}
    <section>
      <Container>
        <Row>
          <Col lg='6'>
            <div className="hero__content" data-aos="fade-right">
              <div className="hero__subtitle d-flex align-items-center">
                <Subtitle subtitle={'Know Before You Go'} />
                <img src={worldImg} alt="" />
              </div>
              <h1>Traveling Opens the door to creating{" "} <span className="highlight">memories&nbsp;</span>that last a lifetime</h1>
              <p>
                Discover the beauty of the world, from the serene beaches of Bali to the historic streets of Rome. Whether you're seeking adventure, relaxation, or a cultural journey, we've got the perfect destination for you.
              </p>
            </div>
          </Col>
          <Col lg='2'>
            <div className="hero-img-box" data-aos="fade-up">
              <img src={heroImg01} alt="Travel Destination 1" />
            </div>
          </Col>
          <Col lg='2'>
            <div className="hero-img-box hero__video-box mt-4 " data-aos="fade-down">
              <video src={heroVideo} alt="Travel Video" autoPlay loop muted />
            </div>
          </Col>
          <Col lg='2'>
            <div className="hero-img-box mt-5" data-aos="fade-up">
              <img src={heroImg02} alt="Travel Destination 2" />
            </div>
          </Col>
          <SearchBar />
        </Row>
      </Container>
    </section>
    {/*---------hero section end----------- */}

    <section>
      <Container>
        <Row>
          <Col lg='3' data-aos="fade-right">
            <h5 className='services__subtitle'><Subtitle subtitle={"What We Offer"} /></h5>
            <h2 className='services__title'>we offer our best services</h2>
          </Col>
          <ServiceList />
        </Row>
      </Container>
    </section>

    {/*-------featured tour section start -------- */}
    <section>
      <Container>
        <Row>
          <Col lg='12' className='mb-5'>
            <Subtitle subtitle={'Explore  Our Top Tours'} />
            <h2 className="featured_tour-title">Our featured tours</h2>
          </Col>
          <FeatureTourList />
        </Row>
      </Container>
    </section>
    {/*-------featured tour section end -------- */}

    {/* -----------experience section start------------- */}
    <section>
      <Container>
        <Row>
          <Col lg='6' data-aos="fade-right">
            <div className="experience__content">
              <Subtitle subtitle={'Experience'} />
              <h2>With our all experience <br /> we make your travels unforgettable</h2>
              <p>                  With over 15 years of expertise in the travel industry, we have been helping adventurers, families, and business travelers explore the world safely and affordably
              </p>
            </div>

            <div className="counter__wrapper d-flex align-item-center gap-5">
              <div className="counter__box">
                <span>12k+</span>
                <h6>Successfull Trips</h6>
              </div>
              <div className="counter__box">
                <span>2k+</span>
                <h6>Regular clients</h6>
              </div>
              <div className="counter__box">
                <span>15</span>
                <h6>Years of Experience</h6>
              </div>

            </div>
          </Col>
          <Col lg='6'>
            <div className="experience__img">
              <img src={experienceImg} alt="Experience" />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
    {/* -----------experience section end------------- */}

    {/* -----------gallery section start---------- */}
    <section>
      <Container>
        <Row>
          <Col lg='12' data-aos="fade-right">
            <Subtitle subtitle={'Gallery'} />
            <h2 className="gallery__title">Visit our customer tour gallery</h2>
          </Col>
          <Col lg='12'>
            <MasonryImagesGallery />
          </Col>
        </Row>
      </Container>
    </section>
    {/* -----------gallery section end---------- */}

    {/* ------------testimonial section start---------- */}
    <section>
      <Container>
        <Row>
          <Col lg='12' data-aos="fade-right">
            <Subtitle subtitle={'Fans Love'} />
            <h2 className='testimonial__title'>Hear What Our Travelers Say</h2>
          </Col>
          <Col lg='12' >
            <Testimonials />
          </Col>
        </Row>
      </Container>
    </section>
    {/* ------------testimonial section end---------- */}


    <section>
      <Container>
        <Row>
          <Col lg='12' data-aos="fade-right">
            <Subtitle subtitle={'Our Guides'} />
            <h2 className='testimonial__title'>Meet the Experts Behind Your Journey</h2>
          </Col>
          <Col lg='12' data-aos="fade-up">
          <AboutUs />
          </Col>
        </Row>
      </Container>
    </section>
    
    <NewsLetter />
  </>
};

export default Home;
