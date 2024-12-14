import React from 'react';
import Slider from 'react-slick';
import ava01 from '../../assets/images/ava01.png';
import ava02 from '../../assets/images/ava02.png';
import ava03 from '../../assets/images/ava03.png';
import ava04 from '../../assets/images/ava04.png';
import ava05 from '../../assets/images/ava05.png';

const Testimonials = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 4000,
    swipeToSlide: true,
    autoplaySpeed: 4000,
    slidesToShow: 3,

    responsive: [
      {
        breakpoint: 992,
        settings: {
          slideToShow: 2,
          slideToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slideToShow: 1,
          slideToScroll: 1,
        },
      },
    ],
  };

  return (
    <Slider {...settings}>
      <div className="testimonial py-4 px-3">
        <p>
          "Traveling with Travel World was an amazing experience! The trip was perfectly planned, and we had no issues during our vacation. The team was highly professional, and I would definitely recommend them to anyone looking for a hassle-free travel experience."
        </p>
        <div className="d-flex align-items-center gap-4 mt-3">
          <img src={ava01} className="w-25 h-25 rounded-2" alt="Customer Avatar" />
          <div>
            <h6 className="mb-0 mt-3">Ananya Iyer</h6>
            <p>Frequent Traveler</p>
          </div>
        </div>
      </div>

      <div className="testimonial py-4 px-3">
        <p>
          "My family and I had a wonderful holiday thanks to Travel World! From booking flights to selecting the perfect accommodation, everything was seamless. The customer support team was always available to assist us. Highly recommend their services!"
        </p>
        <div className="d-flex align-items-center gap-4 mt-3">
          <img src={ava02} className="w-25 h-25 rounded-2" alt="Customer Avatar" />
          <div>
            <h6 className="mb-0 mt-3">Rohan Sharma</h6>
            <p>Family Vacationer</p>
          </div>
        </div>
      </div>

      <div className="testimonial py-4 px-3">
        <p>
          "I’ve used Travel World multiple times for my business trips, and they never disappoint. They handle everything from flight bookings to accommodation, ensuring I can focus on my work without worrying about travel arrangements."
        </p>
        <div className="d-flex align-items-center gap-4 mt-3">
          <img src={ava03} className="w-25 h-25 rounded-2" alt="Customer Avatar" />
          <div>
            <h6 className="mb-0 mt-3">Vikram Joshi</h6>
            <p>Business Traveler</p>
          </div>
        </div>
      </div>

      <div className="testimonial py-4 px-3">
        <p>
          "I had an unforgettable adventure in the Himalayas thanks to Travel World. Their detailed itinerary, local expertise, and exceptional service made the entire trip perfect. I can't wait to book my next trip with them! A special thank to Travel World."
        </p>
        <div className="d-flex align-items-center gap-4 mt-3">
          <img src={ava04} className="w-25 h-25 rounded-2" alt="Customer Avatar" />
          <div>
            <h6 className="mb-0 mt-3">Priya Rao</h6>
            <p>Adventure Enthusiast</p>
          </div>
        </div>
      </div>

      <div className="testimonial py-4 px-3">
        <p>
          "As a solo traveler, I was a bit nervous about planning my trip, but Travel World made it easy and stress-free. Their recommendations were spot-on, and I felt supported throughout my journey. I'm already planning my next solo adventure with them!"
        </p>
        <div className="d-flex align-items-center gap-4 mt-3">
          <img src={ava05} className="w-25 h-25 rounded-2" alt="Customer Avatar" />
          <div>
            <h6 className="mb-0 mt-3">Kavya Singh</h6>
            <p>Solo Traveler</p>
          </div>
        </div>
      </div>
    </Slider>
  );
};

export default Testimonials;
