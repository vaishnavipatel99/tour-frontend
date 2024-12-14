// import React, { useEffect } from 'react'
// import './footer.css'
// import { Container, Row, Col, ListGroup, ListGroupItem } from 'reactstrap'
// import { Link } from 'react-router-dom'
// import logo from '../../assets/images/logo.png'
// // import { AiFillCaretRight } from "react-icons/ai";
// import Aos from "aos";
// import { BsFillCaretRightFill } from "react-icons/bs";
// import "aos/dist/aos.css";

// const quick__links = [
//   {
//     path: '/home',
//     display: 'Home'
//   },
//   {
//     path: '/about',
//     display: 'About'
//   },
//   {
//     path: '/tours',
//     display: 'Tours'
//   },
// ]

// const quick__links2 = [
//   {
//     path: '/gallery',
//     display: 'Gallery'
//   },
//   {
//     path: '/login',
//     display: 'Login'
//   },
//   {
//     path: '/register',
//     display: 'Register'
//   },
// ]

// export const Footer = () => {
//   // TO craete a react hook to add a smooth scroll animation....
//   useEffect(() => {
//     Aos.init({ duration: 3000 });
//   }, []);
  
//   const year = new Date().getFullYear();

//   return (
//     <footer className='footer'>
//       <Container data-aos="fade-up">
//         <Row>
//           <Col lg='3'>
//             <div className="logo">
//               <img src={logo} alt="" />
//               <p>"Travel isn't just about places, it's about people, connections, and unforgettable experiences.Pack your bags, and we'll take care of the rest - because your adventure begins here."</p>
//               <div className="social__links d-flex align-items-center gap-4">
//                 <span>
//                   <Link to='#'><i class="ri-youtube-line"></i></Link>
//                 </span>
//                 <span>
//                   <Link to='#'><i class="ri-github-fill"></i></Link>
//                 </span>
//                 <span>
//                   <Link to='#'><i class="ri-facebook-circle-line"></i></Link>
//                 </span>
//                 <span>
//                   <Link to='#'><i class="ri-instagram-line"></i></Link>
//                 </span>
//               </div>
//             </div>
//           </Col>
//           <Col ld='3'>
//             <h5 className="footer__link-title">Discover</h5>
//             <ListGroup className='footer__quick-links'>
//               {
//                 quick__links.map((item, index) => (
//                   <ListGroupItem key={index} className='p5-0 border-0'>
//                     <AiFillCaretRight />&nbsp;
//                     <Link to={item.path}>{item.display}</Link>
//                   </ListGroupItem>
//                 ))
//               }
//             </ListGroup>
//           </Col>
//           <Col ld='3'>
//             <h5 className="footer__link-title">Quick Links</h5>
//             <ListGroup className='footer__quick-links'>
//               {
//                 quick__links2.map((item, index) => (
//                   <ListGroupItem key={index} className='p5-0 border-0'>
//                   <AiFillCaretRight />&nbsp;
//                     <Link to={item.path}>{item.display}</Link>
//                   </ListGroupItem>
//                 ))
//               }
//             </ListGroup>
//           </Col>
//           <Col ld='3'>
//             <h5 className="footer__link-title">Contact</h5>
//             <ListGroup className='footer__quick-links'>
//               <ListGroupItem className='p5-0 border-0 d-flex align-items-center gap-3'>
//                 <h6 className='mb-0 d-flex align-items-center gap-2'>
//                   <span><i class="ri-map-pin-line"></i></span>
//                   Address:
//                 </h6>

//                 <p className='mb-0'>Tech Park sec-01,
//                   DLF Cyber City Gurgaon,
//                   Haryana – 122018, India</p>
//               </ListGroupItem>
//             </ListGroup>
//             <ListGroup className='footer__quick-links'>
//               <ListGroupItem className='p5-0 border-0 d-flex align-items-center gap-3'>
//                 <h6 className='mb-0 d-flex align-items-center gap-2'>
//                   <span><i class="ri-mail-line"></i></span>
//                   Email:
//                 </h6>

//                 <p className='mb-0'>tourworld@gmail.com</p>
//               </ListGroupItem>
//             </ListGroup>
//             <ListGroup className='footer__quick-links'>
//               <ListGroupItem className='p5-0 border-0 d-flex align-items-center gap-3'>
//                 <h6 className='mb-0 d-flex align-items-center gap-2'>
//                   <span><i class="ri-phone-fill"></i></span>
//                   Phone:
//                 </h6>

//                 <p className='mb-0'>+0123456789</p>
//               </ListGroupItem>
//             </ListGroup>
//           </Col>
//           <hr />
//           <Col lg='12' className='text-center pt-5'>
//             <p className="copyright">Copyright {year}, designe and develope by tourworld.All rights resrved.</p></Col>
//         </Row>
//       </Container>
//     </footer >
//   )
// }


import React, { useEffect } from 'react'
import './footer.css'
import { Container, Row, Col, ListGroup, ListGroupItem } from 'reactstrap'
import { Link } from 'react-router-dom'
import logo from '../../assets/images/logo.png'
import { BsFillCaretRightFill } from "react-icons/bs";
import Aos from "aos";
import "aos/dist/aos.css";

const quick__links = [
  {
    path: '/home',
    display: 'Home'
  },
  {
    path: '/about',
    display: 'About'
  },
  {
    path: '/tours',
    display: 'Tours'
  },
]

const quick__links2 = [
  {
    path: '/gallery',
    display: 'Gallery'
  },
  {
    path: '/login',
    display: 'Login'
  },
  {
    path: '/register',
    display: 'Register'
  },
]

export const Footer = () => {
  // TO craete a react hook to add a smooth scroll animation....
  useEffect(() => {
    Aos.init({ duration: 3000 });
  }, []);
  
  const year = new Date().getFullYear();

  return (
    <footer className='footer'>
      <Container >
        <Row>
          <Col lg='3'>
            <div className="logo">
              <img src={logo} alt="" />
              <p data-aos="fade-up">"Travel isn't just about places, it's about people, connections, and unforgettable experiences.Pack your bags, and we'll take care of the rest - because your adventure begins here."</p>
              <div className="social__links d-flex align-items-center gap-4" data-aos="fade-up">
                <span>
                  <Link to='#'><i class="ri-youtube-line"></i></Link>
                </span>
                <span>
                  <Link to='#'><i class="ri-github-fill"></i></Link>
                </span>
                <span>
                  <Link to='#'><i class="ri-facebook-circle-line"></i></Link>
                </span>
                <span>
                  <Link to='#'><i class="ri-instagram-line"></i></Link>
                </span>
              </div>
            </div>
          </Col>
          <Col ld='3'>
            <h5 className="footer__link-title">Discover</h5>
            <ListGroup className='footer__quick-links' data-aos="fade-up">
              {
                quick__links.map((item, index) => (
                  <ListGroupItem key={index} className='p5-0 border-0'>
                    {/* <BsFillCaretRightFill /> */}
                    <Link to={item.path}>{item.display}</Link>
                  </ListGroupItem>
                ))
              }
            </ListGroup>
          </Col>
          <Col ld='3'>
            <h5 className="footer__link-title">Quick Links</h5>
            <ListGroup className='footer__quick-links' data-aos="fade-up">
              {
                quick__links2.map((item, index) => (
                  <ListGroupItem key={index} className='p5-0 border-0'>
                  {/* <BsFillCaretRightFill />&nbsp; */}
                    <Link to={item.path}>{item.display}</Link>
                  </ListGroupItem>
                ))
              }
            </ListGroup>
          </Col>
          <Col ld='3'>
            <h5 className="footer__link-title">Contact</h5>
            <ListGroup className='footer__quick-links' data-aos="fade-up">
              <ListGroupItem className='p5-0 border-0 d-flex align-items-center gap-3' >
                <h6 className='mb-0 d-flex align-items-center gap-2'>
                  <span><i class="ri-map-pin-line"></i></span>
                  Address:
                </h6>

                <p className='mb-0'>Tech Park sec-01,
                  DLF Cyber City Gurgaon,
                  Haryana – 122018, India</p>
              </ListGroupItem>
            </ListGroup>
            <ListGroup className='footer__quick-links' data-aos="fade-up">
              <ListGroupItem className='p5-0 border-0 d-flex align-items-center gap-3'>
                <h6 className='mb-0 d-flex align-items-center gap-2'>
                  <span><i class="ri-mail-line"></i></span>
                  Email:
                </h6>

                <p className='mb-0'>tourworld@gmail.com</p>
              </ListGroupItem>
            </ListGroup>
            <ListGroup className='footer__quick-links' data-aos="fade-up">
              <ListGroupItem className='p5-0 border-0 d-flex align-items-center gap-3'>
                <h6 className='mb-0 d-flex align-items-center gap-2'>
                  <span><i class="ri-phone-fill"></i></span>
                  Phone:
                </h6>

                <p className='mb-0'>+0123456789</p>
              </ListGroupItem>
            </ListGroup>
          </Col>
          <hr />
          <Col lg='12' className='text-center pt-5'>
            <p className="copyright">Copyright {year}, designe and develope by tourworld.All rights resrved.</p></Col>
        </Row>
      </Container>
    </footer >
  )
}
