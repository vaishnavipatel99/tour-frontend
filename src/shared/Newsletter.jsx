import React from 'react'
import './newsletter.css'
import {Container,Row,Col} from 'reactstrap'
import maleTourist from '../assets/images/male-tourist.png'


const Newsletter = () => {
  return (
  <section className='newsletter'>
    <Container>
        <Row>
            <Col lg='6'>
            <div className='newsletter_content'>
                <h2>Subscribe Now To Get Useful Traveling Information.</h2>
                <div className="newsletter_input">
                    <input type="email" placeholder='Enter your email'/>
                    <button className="btn newsletter_btn">Subscribe</button>
                </div>
                <p>Welcome to our tourism website! By subscribing now, you will gain access to a wealth of useful travel information, including destination guides, travel tips, exclusive deals, and updates on the latest travel trends.Simply enter your email address to start receiving our newsletters and make the most of your adventures. Happy travels!</p>
            </div>
            </Col>
            <Col lg='6'>
                <div className="newsletter_img">
                    <img src={maleTourist} alt=''/>
                </div>
            </Col>
        </Row>
    </Container>
  </section>
  )
}

export default Newsletter
