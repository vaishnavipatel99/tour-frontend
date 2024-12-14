import React, { useState, useContext, useRef } from 'react'
import { Container, Row, Col, FormGroup, Button, Form } from 'reactstrap'
import { Link, useNavigate } from 'react-router-dom'
import '../styles/login.css'
import registerImg from '../assets/images/register.png'
import userIcon from '../assets/images/user.png'
import Swal from 'sweetalert2'; // Import SweetAlert2
import { AuthContext } from './../context/AuthContext'
import { BASE_URL } from './../utils/config'

const Register = () => {

  const [credentials, setCredentials] = useState({
    username: undefined,
    email: undefined,
    password: undefined
  });

  const { dispatch } = useContext(AuthContext)
  const navigate = useNavigate()

  // Create refs for each input field
  const usernameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const handleChange = e => {
    setCredentials(prev => ({ ...prev, [e.target.id]: e.target.value }))
  };

  const validateForm = () => {
    const { username, email, password } = credentials;

    if (!username) {
      Swal.fire({
        icon: 'error',
        title: 'Missing Username',
        text: 'Please enter a username.',
        didClose: () => usernameRef.current.focus(), // Focus on the username field
      });
      return false;
    }

    if (!email) {
      Swal.fire({
        icon: 'error',
        title: 'Missing Email',
        text: 'Please enter an email address.',
        didClose: () => emailRef.current.focus(), // Focus on the email field
      });
      return false;
    }

    // Basic email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Swal.fire({
        icon: 'error',
        title: 'Invalid Email',
        text: 'Please enter a valid email address.',
        didClose: () => emailRef.current.focus(), 
        timer: 3000,
      });
      return false;
    }

    if (!password) {
      Swal.fire({
        icon: 'error',
        title: 'Missing Password',
        text: 'Please enter a password.',
        didClose: () => passwordRef.current.focus(), 
        timer: 3000,

      });
      return false;
    }

    if (password.length < 6) {
      Swal.fire({
        icon: 'error',
        title: 'Weak Password',
        text: 'Password should be at least 6 characters long.',
        didClose: () => passwordRef.current.focus(), 
        timer: 3000,

      });
      return false;
    }

    return true;
  };

  const handleClick = async e => {
    e.preventDefault();
    if (!validateForm()) {
      return; // Stop further execution if validation fails
    }

    try {
      const res = await fetch(`${BASE_URL}/auth/register`, {
        method: 'post',
        headers: {
          'content-type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });
      const result = await res.json()


      if (!res.ok) {
        // Show error message using SweetAlert
        Swal.fire({
          icon: 'error',
          title: 'Registration Failed',
          text: result.message,
          timer: 3000,
        });

        return; // Make sure to stop further execution if there's an error
      }
      Swal.fire({
        icon: 'success',
        title: 'Registration Successful',
        text: 'Your account has been created successfully!',
        timer: 3000,
      });
      dispatch({ type: 'REGISTER_SUCCESS' });
      navigate('/login');

    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: err.message,
      });

    }
  }

  return <section>
    <Container>
      <Row>
        <Col lg='8' className='m-auto'>
          <div className="login__container d-flex justify-content-between">
            <div className="login__img">
              <img src={registerImg} alt="register" />
            </div>

            <div className="login__form">
              <div className="user">
                <img src={userIcon} alt="user" />
              </div>
              <h2>Register</h2>

              <Form onSubmit={handleClick}>
                <FormGroup>
                  <input type="text" placeholder='Username' id='username' onChange={handleChange} ref={usernameRef} />
                </FormGroup>
                <FormGroup>
                  <input type="email" placeholder='Email' id='email' onChange={handleChange} ref={emailRef} />
                </FormGroup>
                <FormGroup>
                  <input type="password" placeholder='Password' id='password' onChange={handleChange} ref={passwordRef} />
                </FormGroup>
                <Button className='btn secondary__btn auth__btn' type='submit'>Create Account</Button>
              </Form>
              <p>Already have an account? <Link to='/login'>login</Link></p>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  </section>
}

export default Register;


