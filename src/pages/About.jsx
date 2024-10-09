import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import ava01 from '../assets/images/guide1.png';
import ava02 from '../assets/images/guide2.png';
import ava03 from '../assets/images/guide3.png';
import '../styles/about.css';

const AboutUs = () => {
  return (
    <div className="container py-5">
      {/* Hero Section */}
      <div className="text-center mb-5">
        <h1 className="display-5 fw-bold" style={{ color: "#ff7e01" }}>
          Meet Our Tour Guides
        </h1>
        <p className="lead fw-normal" style={{ color: "#333333" }}>
          Our expert guides are the heart of our tours. Get to know the team who will make your trip unforgettable.
        </p>
      </div>

      {/* Tour Guides Section */}
      <div className="row g-4">
        {/* Guide 1 */}
        <div className="col-lg-4 col-md-6 col-sm-12" >
          <div className="about__card card h-100 text-center border-0 position-relative">
            <img
              src={ava01}
              alt="Minaxi Jain"
              className="card-img-top rounded-circle mx-auto mt-3 shadow-lg"
              style={{ width: "150px", height: "150px", border: "2px solid #faa935" }}
            />
            <div className="card-body">
              <h5 className="card-title fw-bold" style={{ color: "#333333" }}>Minaxi Jain</h5>
              <p className="text-muted">Expert in Historical Tours</p>
              <p className="card-text">
                With over 10 years of experience in leading historical tours across Europe, Minaxi's vast knowledge and passion for history make her an exceptional guide.
              </p>
            </div>
            <button className="hire-button">Hire Me!</button>
          </div>
        </div>

        {/* Guide 2 */}
        <div className="col-lg-4 col-md-6 col-sm-12" >
          <div className="about__card card h-100 text-center border-0 position-relative">
            <img
              src={ava02}
              alt="Dhaval Shah"
              className="card-img-top rounded-circle mx-auto mt-3 shadow-lg"
              style={{ width: "150px", height: "150px", border: "2px solid #faa935" }}
            />
            <div className="card-body">
              <h5 className="card-title fw-bold" style={{ color: "#333333" }}>Dhaval Shah</h5>
              <p className="text-muted">Adventure and Nature Specialist</p>
              <p className="card-text">
                An adventure enthusiast, Dhaval specializes in leading outdoor and nature expeditions. From hiking in the mountains to exploring wildlife reserves, he ensures that every adventure seeker gets the experience of a lifetime.
              </p>
            </div>
            <button className="hire-button">Hire Me!</button>
          </div>
        </div>

        {/* Guide 3 */}
        <div className="col-lg-4 col-md-6 col-sm-12" >
          <div className="about__card card h-100 text-center border-0 position-relative">
            <img
              src={ava03}
              alt="Amit Khanna"
              className="card-img-top rounded-circle mx-auto mt-3 shadow-lg"
              style={{ width: "150px", height: "150px", border: "2px solid #faa935" }}
            />
            <div className="card-body">
              <h5 className="card-title fw-bold" style={{ color: "#333333" }}>Amit Khanna</h5>
              <p className="text-muted">Cultural and Culinary Tours Expert</p>
              <p className="card-text">
                Amit has spent years exploring different cultures, learning their customs, and tasting their unique cuisines. His tours combine cultural immersion with culinary delights.
              </p>
            </div>
            <button className="hire-button">Hire Me!</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
