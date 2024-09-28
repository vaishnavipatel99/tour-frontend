// import React from 'react';
// import { Container, Row, Col } from 'reactstrap';
// import '../styles/about.css';
// import aboutImg from '../assets/images/about.jpg' 


// const AboutUs = () => {
//   return (
//     <section className="about__section">
//       <Container>
//         <Row>
//           <Col lg="12" className="text-center mb-5">
//             <h2 className="about__title">About Us</h2>
//           </Col>
//           <Col lg="6" className="about__content">
//             <h3>Welcome to Our Tours & Travel Agency</h3>
//             <p>
//               At [Your Company Name], we are passionate about making your travel dreams a reality. 
//               Whether you're seeking adventure, relaxation, or cultural immersion, we have a wide 
//               range of tours designed to cater to all kinds of travelers. Our mission is to provide 
//               unique and personalized travel experiences, ensuring every journey is unforgettable.
//             </p>
//             <p>
//               With years of experience in the travel industry, our dedicated team works tirelessly 
//               to curate the best travel itineraries that not only showcase the beauty of destinations 
//               but also create lasting memories. Our tour packages are crafted to offer the perfect 
//               blend of adventure, luxury, and affordability.
//             </p>
//             <h3>Why Choose Us?</h3>
//             <ul>
//               <li>Professional and experienced tour guides</li>
//               <li>Personalized tour packages</li>
//               <li>Seamless and hassle-free booking experience</li>
//               <li>24/7 customer support</li>
//               <li>Commitment to quality and customer satisfaction</li>
//             </ul>
//           </Col>
//           <Col lg="6" className="about__image">
//             <img src={aboutImg} alt="About Us" className="w-100" />
//           </Col>
//         </Row>
//       </Container>
//     </section>
//   );
// };

// export default AboutUs;


import React, { useEffect } from 'react';
import { Container, Row, Col, Button, ListGroup, ListGroupItem } from 'reactstrap';
import $ from 'jquery';
import '../styles/about.css';
import CommonSection from '../shared/CommonSection';
import aboutImg from '../assets/images/pexels-david-bartus-586687.jpg'
import galleryImg from '../assets/images/gallery-04.jpg'
import tourImg from '../assets/images/tour-img04.jpg'
import aboutVideo from '../assets/images/hero-video.mp4'
//import welcomeTour from '../assets/images/Welcome_to_TourWorld.png'
import NewsLetter from '../shared/NewsLetter';
import SearchBar from '../shared/SearchBar';


const AboutUs = () => {
    useEffect(() => {
        // jQuery effects for fade-in and scroll animations
        $(window).on('scroll', function () {
            $('.about__content, .about__image img').each(function () {
                const position = $(this).offset().top;
                const scrollPosition = $(window).scrollTop() + $(window).height();
                if (scrollPosition > position) {
                    $(this).addClass('fade-in');
                }
            });
        });
    }, []);

    return (
        <>
            <CommonSection title={"About us"} />
            <section >
                <Container>
                    <Row>
                        <Col lg='6'>
                            <div className='about-top'>
                                <h1>
                                    We Are Very Trusted Tour And Travel Agenncy,Standing Up For You All
                                </h1>
                                <ListGroup className='about-links'>
                                    <ListGroupItem className='p5-0 border-0 d-flex align-items-center gap-3'>
                                        <h6 className='mb-0 d-flex align-items-center gap-2'>
                                            <span><i class="ri-money-dollar-circle-fill"></i></span>
                                            Affordable Prices:
                                            <span><i class="ri-mental-health-fill"></i></span>
                                            Prioritize Comfort:
                                        </h6>
                                    </ListGroupItem>
                                </ListGroup>
                                <p>
                                    Discover the perfect blend of affordability and comfort with our tourism services. At TRAVELWORLD, we believe that exploring new destinations shouldn't come with a hefty price tag or compromise on comfort. Our carefully curated packages are designed to offer you the best experiences without breaking the bank. We prioritize your comfort by providing top-notch accommodations and personalized service, ensuring that every moment of your journey is relaxing and enjoyable. Let us take care of the details so you can focus on making unforgettable memories. Explore more for less with us today!
                                </p>
                            </div>
                        </Col>
                        <Col lg='6'>
                            <div className='about-video-box'>
                                <video src={aboutVideo} autoPlay loop controls></video>
                            </div>
                        </Col>
                    </Row>
                    <Row>
                        <Col lg='6'>
                            <SearchBar />
                            <Col lg='3'>
                                <div className='about-search'>
                                    <img src={tourImg} alt="" />
                                    <img src={aboutImg} alt="" id='third' />
                                    <img src={galleryImg} alt="" id='second' />
                                </div>
                            </Col>
                            <Col lg='3'>
                                <div className='about-search2'>
                                    <img src={aboutImg} alt="" height={100} />
                                </div>
                            </Col>
                        </Col>
                        <Col lg='6'>
                            
                            <Col>
                                <h2>Book Your Dream Adventure Today!</h2>

                                <div className="aboout-para">
                                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Vero, fuga accusantium officia aut laborum quis, nisi excepturi eum earum corrupti assumenda adipisci nesciunt natus cumque eligendi ad error, cum saepe.</p>
                                </div>

                            </Col>
                        </Col>
                    </Row>
                </Container>
            </section>
            <NewsLetter />

        </>
        // <section className="about__section">
        //   <Container>
        //     <Row>
        //     <Col lg='12'>
        //         <div className='hero-img-box mt-0'>
        //           <div className="video__wrapper">
        //             <video src={aboutVideo} controls autoPlay muted loop className="about__video"></video>
        //             <div className="video__overlay-text">
        //               <h1>Explore the World with Us</h1>
        //               <p>Experience unforgettable journeys with personalized tours tailored to your desires.</p>
        //             </div>
        //           </div>
        //         </div>
        //       </Col>
        //       <Col>
        //         <div className='text-center mt-3 about__text'>
        //             <h1>About Us</h1>
        //         </div>
        //       </Col>
        //     </Row>
        //     <Row>
        //         <Col lg='6'>
        //         <div className='welcomeTour d-flex align-items-center'>
        //             <img src={welcomeTour} alt="" />
        //         </div>
        //         </Col>
        //     </Row>
        //     </Container>
        // </section>
    );
};

export default AboutUs;
