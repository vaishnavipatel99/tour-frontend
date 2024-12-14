import React, { useState, useContext } from 'react';
import Swal from 'sweetalert2';
import 'bootstrap/dist/css/bootstrap.min.css';
import ava01 from '../assets/images/guide1.png';
import ava02 from '../assets/images/guide2.png';
import ava03 from '../assets/images/guide3.png';
import '../styles/about.css';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AboutUs = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleHireClick = (guideName) => {
    if (!user || user === undefined || user === null) {
      Swal.fire({
        icon: 'warning',
        title: 'Please sign in first',
        text: 'Redirecting to login page...',
      });
      navigate('/login');
      return;
    }
    setSelectedGuide(guideName);
    setShowModal(true);
    showFormModal(guideName);
  };

  const showFormModal = (guideName) => {
    Swal.fire({
      title: `Hire ${guideName}!`,
      html: `
        <div class="text-start">
          <div class="mb-3">
            <label for="name" class="form-label">Your Name</label>
            <input type="text" id="name" class="form-control border-info" placeholder="Enter your name" value="${formData.name}" required />
          </div>
          <div class="mb-3">
            <label for="email" class="form-label">Email address</label>
            <input type="email" id="email" class="form-control border-info" placeholder="Enter your email" value="${formData.email}" required />
          </div>
          <div class="mb-3">
            <label for="message" class="form-label">Message</label>
            <textarea id="message" class="form-control border-info" rows="3" placeholder="Enter your message" required>${formData.message}</textarea>
          </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'Send Inquiry',
      cancelButtonText: 'Close',
      customClass: {
        popup: 'dark-popup',
        title: 'dark-title',
        confirmButton: 'dark-confirm-button',
        cancelButton: 'dark-cancel-button',
      },
      preConfirm: () => {
        const name = Swal.getPopup().querySelector('#name').value;
        const email = Swal.getPopup().querySelector('#email').value;
        const message = Swal.getPopup().querySelector('#message').value;

        if (!name || !email || !message) {
          Swal.showValidationMessage(`Please fill out all fields.`);
        }

        return { name, email, message };
      },
    }).then((result) => {
      if (result.isConfirmed) {
        handleFormSubmit(result.value);
      }
    });
  };

  const handleFormSubmit = (data) => {
    // Simulate form submission
    setFormData({ name: '', email: '', message: '' }); // Reset form data

    // Show success message
    Swal.fire({
      icon: 'success',
      title: 'Thank You!',
      text: 'Your inquiry has been sent successfully.',
      confirmButtonText: 'OK',
      customClass: {
        popup: 'dark-popup',
        title: 'dark-title',
        confirmButton: 'dark-confirm-button',
      },
    });
  };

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
        <div className="col-lg-4 col-md-6 col-sm-12">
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
            <button className="hire-button" onClick={() => handleHireClick("Minaxi Jain")}>
              Hire Me!
            </button>
          </div>
        </div>

        {/* Guide 2 */}
        <div className="col-lg-4 col-md-6 col-sm-12">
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
                An adventure enthusiast, Dhaval specializes in leading outdoor and nature expeditions.
              </p>
            </div>
            <button className="hire-button" onClick={() => handleHireClick("Dhaval Shah")}>
              Hire Me!
            </button>
          </div>
        </div>

        {/* Guide 3 */}
        <div className="col-lg-4 col-md-6 col-sm-12">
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
                Amit has spent years exploring different cultures, learning their customs, and tasting their unique cuisines.
              </p>
            </div>
            <button className="hire-button" onClick={() => handleHireClick("Amit Khanna")}>
              Hire Me!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
