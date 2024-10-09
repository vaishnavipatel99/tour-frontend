import React,{useState,useContext,useRef} from 'react'
import './booking.css'
import { Form,FormGroup,ListGroup,ListGroupItem,Button } from 'reactstrap'
import {useNavigate} from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'
import { BASE_URL } from '../../utils/config'
import Swal from 'sweetalert2'; // Import SweetAlert2

const Booking = ({tour,avgRating}) => {
    const {price,reviews,title} = tour
    const navigate = useNavigate()
    const {user} = useContext(AuthContext)

    const [booking,setBooking]=useState({
        userId:user && user._id,
        userEmail:user && user.email,
        tourName:title,
        fullName:'',
        phone:'',
        guestSize:1,
        bookAt:''
    })

    const fullNameRef = useRef(null);
    const phoneRef = useRef(null);
    const bookAtRef = useRef(null);
    const guestSizeRef = useRef(null);
  
    const handleChange = e=>{
        setBooking(prev=>({...prev, [e.target.id]:e.target.value}))
    };

    const validateForm = () => {
        const { fullName, phone, bookAt, guestSize } = booking;
    
        // Validate fields
        if (!fullName) {
          Swal.fire({
            icon: 'error',
            title: 'Missing Full Name',
            text: 'Please enter your full name.',
            didClose: () => fullNameRef.current.focus(), // Focus on the full name field
          });
          return false;
        }
    
        if (!phone || isNaN(phone)) {
          Swal.fire({
            icon: 'error',
            title: 'Invalid Phone Number',
            text: 'Please enter a valid phone number.',
            didClose: () => phoneRef.current.focus(), // Focus on the phone field
          });
          return false;
        }
    
        if (!bookAt) {
          Swal.fire({
            icon: 'error',
            title: 'Missing Booking Date',
            text: 'Please select a booking date.',
            didClose: () => bookAtRef.current.focus(), // Focus on the booking date field
          });
          return false;
        }
    
        if (!guestSize || isNaN(guestSize) || guestSize <= 0) {
          Swal.fire({
            icon: 'error',
            title: 'Invalid Guest Size',
            text: 'Please enter a valid number of guests.',
            didClose: () => guestSizeRef.current.focus(), // Focus on the guest size field
          });
          return false;
        }
        return true;
      };
    
    const serviceFee = 10
    const totalAmount = Number(price) * Number(booking.guestSize) + Number(serviceFee);

    //send data to the server
    // const handleClick = async e=>{
    //     e.preventDefault();

    //     console.log(booking);
        
    //     try {
    //         if(!user || user === undefined || user === null){
    //             if (!user) {
    //                 return Swal.fire({
    //                   icon: 'warning',
    //                   title: 'Not Signed In',
    //                   text: 'Please sign in to book your tour.',
    //                 });
    //               }
              
    //               if (!validateForm()) {
    //                 return; // Stop further execution if validation fails
    //               }
    //         }
    //         const token = localStorage.getItem('auth_token'); 
    //         const res = await fetch(`${BASE_URL}/booking`,{
    //             method:'post',
    //             headers:{
    //                 'content-type':'application/json',
    //                 Authorization: `Bearer ${token}`
    //             },
    //             credentials:'include',
    //             body:JSON.stringify(booking)
    //         })

    //         const result = await res.json()

    //         if(!res.ok){
    //             Swal.fire({
    //                 icon: 'error',
    //                 title: 'Booking Failed',
    //                 text: result.message,
    //               });
                  
    //               return; // Stop further execution if there's an error
    //             }
    //               // Show success message using SweetAlert
    //   Swal.fire({
    //     icon: 'success',
    //     title: 'Booking Successful',
    //     text: 'Your booking has been confirmed!',
    //   });
    //         navigate("/thank-you");     
    //     } catch (err) {
    //         Swal.fire({
    //             icon: 'error',
    //             title: 'Error',
    //             text: err.message,
    //           });
    //           navigate("/login");     
    //         }
    // }
    const handleClick = async e => {
      e.preventDefault();
  
      try {
          if (!user || user === undefined || user === null) {
              return Swal.fire({
                  icon: 'warning',
                  title: 'Not Signed In',
                  text: 'Please sign in to book your tour.',
              }).then(()=>{
                navigate("/login");
              });
              return;
          }
  
          if (!validateForm()) {
              return; // Stop further execution if validation fails
          }
  
          // No need for token
          const res = await fetch(`${BASE_URL}/booking`, {
              method: 'post',
              headers: {
                  'content-type': 'application/json',
              },
              credentials: 'include',
              body: JSON.stringify(booking),
          });
  
          const result = await res.json();
  
          if (!res.ok) {
              Swal.fire({
                  icon: 'error',
                  title: 'Booking Failed',
                  text: result.message,
              });
              return;
          }
  
          Swal.fire({
              icon: 'success',
              title: 'Booking Successful',
              text: 'Your booking has been confirmed!',
          });
  
          navigate("/thank-you");
          // navigate('/payment', { state: { totalAmount: totalAmount } });
      } catch (err) {
          Swal.fire({
              icon: 'error',
              title: 'Error',
              text: err.message,
          });
      }
  };
  

  return <div className="booking">
    <div className="booking__top d-flex align-items-center justify-content-between">
        <h3>${price} <span> /per person</span></h3>
        <span className='tour__rating d-flex align-items-center gap-1'>
                    <i class="ri-star-fill"></i>
                    {avgRating === 0 ? null : avgRating} ({reviews?.length})
        </span>
    </div>

    {/* -----------booking form--------------- */}
    <div className="booking__form" >
        <h1>Information</h1>
        <Form action="" className="booking__info-form" onSubmit={handleClick}>
            <FormGroup>
                <input type="text" placeholder='Full Name' id='fullName' required onChange={handleChange} ref={fullNameRef}/>
            </FormGroup>
            <FormGroup>
                <input type="number" placeholder='phone' id='phone' required onChange={handleChange} ref={phoneRef}/>
            </FormGroup>
            <FormGroup className='d-flex align-items-center gap-3'>
                <input type="date"  id='bookAt' required onChange={handleChange}  ref={bookAtRef}/>
                <input type="number" placeholder='Guest' id='guestSize' required onChange={handleChange}  ref={guestSizeRef}/>
            </FormGroup>

        </Form>
    </div>
    {/* -----------booking form end--------------- */}

    {/*-------------booking bottom---------- */}
    <div className="booking__bottom">
        <ListGroup>
            <ListGroupItem className='border-0 px-0'>
                <h5 className='d-flex align-items-center gap-1'>
                    ${price} <i class="ri-close-line"></i> 1 person
                </h5>
                <span>${price}</span>
            </ListGroupItem>
            <ListGroupItem className='border-0 px-0'>
                <h5>Service Charge</h5>
                <span>${serviceFee}</span>
            </ListGroupItem>
            <ListGroupItem className='border-0 px-0 total'>
                <h5>Total</h5>
                <span>${totalAmount}</span>
            </ListGroupItem>
        </ListGroup>
        <Button className='btn primary__btn w-100 mt-4' onClick={handleClick}>Pay Now</Button>
    </div>
    {/*-------------booking bottom end---------- */}
  </div> 
}

export default Booking