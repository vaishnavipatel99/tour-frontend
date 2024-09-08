import React from 'react'
import Slider from 'react-slick'
import ava01 from '../../assets/images/ava-1.jpg'
import ava02 from '../../assets/images/ava-2.jpg'
import ava03 from '../../assets/images/ava-3.jpg'

const Testimonials = () => {
    const settings={
        dots:true,
        infinite:true,
        autoplay:true,
        speed:1000,
        swipeToSlide:true,
        autoplaySpeed:2000,
        slidesToShow:3,

        responsive:[
            {
                breakpoint:992,
                settings:{
                    SlidesToShow:2,
                    SlidesToScroll:1,
                    infinite:true,
                    dots:true,
                },
            },
            {
                breakpoint:576,
                settings:{
                    SlidesToShow:1,
                    SlidesToScroll:1,
                },
            },
        ]
    }
  return <Slider {...settings}>
    <div className='testimonial py-4 px-3'>
        <p>I had the most incredible time exploring Italy with Travel world. The guided tours were informative, and the local guides were passionate about their culture. I especially loved the cooking class in Tuscany! Highly recommend!</p>
        <div className='d-flex align-items-center gap-4 mt-3'>
            <img src={ava01} className='w-25 h-25 rounded-2'alt=''/>
            <div>
                <h6 className='mb-0 mt-3'>Ritvik Goswami</h6>
                <p>Customer</p>
            </div>  
        </div>
    </div>
    <div className='testimonial py-4 px-3'>
        <p>Traveling with my family can be challenging,They tailored our trip to fit our needs, and the kids had a blast.From start to finish, everything was seamless.The itinerary suggestions were perfect for my family, and we made memories that will last a lifetime!</p>
        <div className='d-flex align-items-center gap-4 mt-3'>
            <img src={ava02} className='w-25 h-25 rounded-2'alt=''/>
            <div>
                <h6 className='mb-0 mt-3'>Vaishnavi Patel</h6>
                <p>Customer</p>
            </div>
        </div>
    </div>
    <div className='testimonial py-4 px-3'>
        <p>Absolutely loved my trip! The user interface was easy to navigate, and I found great deals on accommodations and activities.The recommendations were spot on, and the customer service was outstanding. I can't wait to plan my next adventure!</p>
        <div className='d-flex align-items-center gap-4 mt-3'>
            <img src={ava03} className='w-25 h-25 rounded-2'alt=''/>
            <div>
                <h6 className='mb-0 mt-3'>Om Ahuja</h6>
                <p>Customer</p>
            </div>
        </div>
    </div>
    <div className='testimonial py-4 px-3'>
        <p>I loved the personalized itinerary! It catered to my interests perfectly, and I felt like I was experiencing the destination like a local. I learned so much about the local culture and history.A wonderful resource for planning my trip!  Can't wait to book my next trip!</p>
        <div className='d-flex align-items-center gap-4 mt-3'>
            <img src={ava02} className='w-25 h-25 rounded-2'alt=''/>
            <div>
                <h6 className='mb-0 mt-3'>Rutvika Agrawal</h6>
                <p>Customer</p>
            </div>
        </div>
    </div>
  </Slider>
}

export default Testimonials
