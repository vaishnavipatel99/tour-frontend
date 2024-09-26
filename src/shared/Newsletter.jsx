import React, { useEffect, useState } from 'react'
import './newsletter.css'
import {Container,Row,Col} from 'reactstrap'
import maleTourist from '../assets/images/male-tourist.png'
import Swal from 'sweetalert2';
import { BsFillSendFill } from "react-icons/bs";
import Aos from "aos";
import "aos/dist/aos.css";

const NewsLetter = () => {
    useEffect(() => {
        Aos.init({ duration: 2000 });
      }, []);
    
      const [email, setEmail] = useState('');
    
      const handleSubscribe = () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
        if (!email) {
          return Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Email cannot be blank!',
          });
        }
    
        if (!emailRegex.test(email)) {
          return Swal.fire({
            icon: 'error',
            title: 'Invalid Email',
            text: 'Please enter a valid email address.',
          });
        }
    
        Swal.fire({
          icon: 'success',
          title: 'Subscribed!',
          text: 'Thank you for subscribing to Travel World! You’ll receive the latest updates and travel insights.',
        });
    
        setEmail('');
      };
    
  return (
    <section className='newsletter'>
        <Container>
            <Row>
                <Col lg='6'>
                    <div className="newsletter__content" data-aos="fade-right">
                        <h2>Subscribe now to get useful traveling information.</h2>
                        <div className="newsletter__input">
                        <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder='Enter your email'
                />
                <button className='btn newsletter__btn' onClick={handleSubscribe}>
                  Submit&nbsp;&nbsp;<BsFillSendFill />
                </button>
                        </div>
                        <p>Stay ahead of the adventure! Subscribe to our newsletter and be the first to discover exclusive offers, travel tips, and the latest updates on our exciting tours. Simply enter your email address, and we'll keep you in the loop with all things travel. Your next unforgettable journey is just an inbox away!</p>
                    </div>
                </Col>
                <Col lg='6'>
                    <div className="newsletter__img"data-aos="fade-left">
                        <img src={maleTourist} alt="Male Tourist" />
                    </div>
                </Col>
            </Row>
        </Container>
    </section>
)
}

export default NewsLetter