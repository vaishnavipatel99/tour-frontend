import React, { useState,useContext,useRef } from 'react'
import {Container,Row,Col,FormGroup,Button,Form} from 'reactstrap'
import {Link,useNavigate} from 'react-router-dom'
import '../styles/login.css'

import loginImg from '../assets/images/login.png'
import userIcon from '../assets/images/user.png'
import Swal from 'sweetalert2'; // Import SweetAlert2
import {AuthContext} from './../context/AuthContext'
import {BASE_URL} from './../utils/config'

const Login = () => {

  const [credentials,setCredentials]=useState({
    email:undefined,
    password:undefined
  });

  const {dispatch} = useContext(AuthContext);
  const navigate = useNavigate();

    // Create refs for each input field
    const emailRef = useRef(null);
    const passwordRef = useRef(null);
  

  const handleChange = e=>{
    setCredentials(prev=>({...prev, [e.target.id]:e.target.value}))
};

const validateForm = () => {
  const { email, password } = credentials;

  // Basic email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email) {
    Swal.fire({
      icon: 'error',
      title: 'Missing Email',
      text: 'Please enter an email address.',
      didClose: () => emailRef.current.focus(), // Focus on the email field
    });
    return false;
  }

  if (!emailRegex.test(email)) {
    Swal.fire({
      icon: 'error',
      title: 'Invalid Email',
      text: 'Please enter a valid email address.',
      didClose: () => emailRef.current.focus(), // Focus on the email field
    });
    return false;
  }

  if (!password) {
    Swal.fire({
      icon: 'error',
      title: 'Missing Password',
      text: 'Please enter a password.',
      didClose: () => passwordRef.current.focus(), // Focus on the password field
    });
    return false;
  }

  return true;
};

  const handleClick = async e =>{
    e.preventDefault();

    if (!validateForm()) {
      return; // Stop further execution if validation fails
    }

    dispatch({type:'LOGIN_START'})

    try {
      const res = await fetch(`${BASE_URL}/auth/login`,{
        method:'post',
        headers:{
          'content-type':'application/json',
        },
        credentials:'include',
        body:JSON.stringify(credentials),
      });

      const result = await res.json();
    //   if(!res.ok) alert(result.message);

    //   // console.log(result.data);
    //   dispatch({type:'LOGIN_SUCCESS',payload:result.data})
    //   navigate('/')
    // } catch (err) {
    //   dispatch({type:'LOGIN_FAILURE',payload:err.message})
    //   // navigate('/register')

    // }
    if (!res.ok) {
      // alert(result.message);
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: result.message,
      });

      if (result.message === 'Failed to login' || result.message === 'Incorrect email or password') {
        navigate('/register');
      }
      return;
    } else {
            // Show success message using SweetAlert
            Swal.fire({
              icon: 'success',
              title: 'Login Successful',
              text: 'You have logged in successfully!',
            });
      
      dispatch({ type: 'LOGIN_SUCCESS', payload: result.data });
      navigate('/');
    }
  } catch (err) {
          // Show error message using SweetAlert
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: err.message,
          });
    
    dispatch({ type: 'LOGIN_FAILURE', payload: err.message });
  }
  }

  return <section>
    <Container>
      <Row>
        <Col lg='8'className='m-auto'>
          <div className="login__container d-flex justify-content-between">
            <div className="login__img">
              <img src={loginImg} alt="" />
            </div> 

            <div className="login__form">
              <div className="user">
                <img src={userIcon} alt="" />
              </div>
              <h2>Login</h2>

              <Form onSubmit={handleClick}>
                <FormGroup>
                  <input type="email" placeholder='Email'  id='email' onChange={handleChange} ref={emailRef}/>
                </FormGroup>
                <FormGroup>
                  <input type="password" placeholder='Password'  id='password' onChange={handleChange} ref={passwordRef} />
                </FormGroup>
                <Button className='btn secondary__btn auth__btn' type='submit'>Login</Button>
              </Form>
              <p>Don't have an account? <Link to='/register'>Create</Link></p>
            </div> 
          </div>
        </Col>
      </Row>
    </Container>
  </section>
}

export default Login;

