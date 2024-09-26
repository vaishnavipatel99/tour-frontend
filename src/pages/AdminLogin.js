import React, { useState, useContext } from 'react';
import {Container,Row,Col,FormGroup,Button,Form} from 'reactstrap'
import {jwtDecode} from 'jwt-decode';
import axios from 'axios';
import '../styles/login.css'

import loginImg from '../assets/images/login.png'
import userIcon from '../assets/images/user.png'

import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext'; // Import the AuthContext
import { BASE_URL } from '../utils/config';
const AdminLogin = () => {
  // const [email, setEmail] = useState('');
  // const [password, setPassword] = useState('');
  const [credentials,setCredentials]=useState({
    email:undefined,
    password:undefined
  });

  const { dispatch } = useContext(AuthContext); // Use the AuthContext
  const navigate = useNavigate();

  const handleChange = e=>{
    setCredentials(prev=>({...prev, [e.target.id]:e.target.value.trim()}))
};

const handleClick = async e =>{
  e.preventDefault();
console.log(credentials);

  dispatch({type:'ADMIN_LOGIN_START'})

  try {
    const res = await fetch(`${BASE_URL}/admin/login`,{
      method:'post',
      headers:{
        'content-type':'application/json',
      },
      // credentials:'include',
      body:JSON.stringify(credentials),
    });

    const result = await res.json();
    console.log(result);
    
  if (!res.ok) {
    alert(result.message || "Login failed");
    dispatch({type: 'ADMIN_LOGIN_FAILURE', payload: result.message})
  } else {
    const decodedToken = jwtDecode(result.token);
      console.log(decodedToken); // Check the decoded token for role, etc.
      const adminData = {
        email: credentials.email,
        role: decodedToken.role,  // Make sure the role exists in the token
        token: result.token,
      };
      localStorage.setItem('auth_token', result.token);
    dispatch({ type: 'ADMIN_LOGIN_SUCCESS', payload: adminData });
    navigate('/admin/dashboard');
  }
} catch (err) {
  console.log(err);
  dispatch({ type: 'ADMIN_LOGIN_FAILURE', payload: err.message });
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

          <Form onSubmit={handleClick} className='tourForm'>
            <FormGroup>
              <input type="email" placeholder='Email'  id='email' onChange={handleChange} />
            </FormGroup>
            <FormGroup>
              <input type="password" placeholder='Password'  id='password' onChange={handleChange}  />
            </FormGroup>
            <Button className='btn secondary__btn auth__btn' type='Login'>Login</Button>
          </Form>
        </div> 
      </div>
    </Col>
  </Row>
</Container>
</section>

};

export default AdminLogin;
