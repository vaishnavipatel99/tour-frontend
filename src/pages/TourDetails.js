import React,{useEffect, useRef,useState,useContext} from 'react'
import '../styles/tour-details.css'
import { Container,Row,Col,Form,ListGroup } from 'reactstrap'
import { useParams } from 'react-router-dom'
import calculateAvgRating from '../utils/appRating'
import avatar from '../assets/images/avatar.jpg'
import Booking from '../components/Booking/Booking'
import NewsLetter from '../shared/NewsLetter'
import useFetch from '../hooks/useFetch'
import { BASE_URL } from '../utils/config'
import { AuthContext } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const TourDetails = () => {

  const {id} = useParams();
  const reviewMsgRef = useRef('');
  const [tourRating,setTourRating]=useState(null);
  const {user} = useContext(AuthContext);
  const navigate = useNavigate();


  //fetch data from database
  const {data:tour ,loading,error} = useFetch(`${BASE_URL}/tours/${id}`);  
  
  //destructure properties from tour object
  const {photo,title,desc,price,reviews=[],city,address,distance,maxGroupSize}=tour;

  //formate date
  const options ={day:'numeric',month:'long',year:'numeric'}

    // Function to show error alert
    const showErrorAlert = (message) => {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: message,
      });
    };
  
    // Function to show success alert
    const showSuccessAlert = (message) => {
      Swal.fire({
        icon: 'success',
        title: 'Success!',
        text: message,
      });
    };  

  //submit request to the server
  // const submitHandler = async (e)=>{
  //   e.preventDefault();
  //   const reviewText = reviewMsgRef.current.value;
  //   try {

  //     if(!user || user === undefined || user === null){
  //       // alert('Please sign in')
  //       Swal.fire({
  //         icon: 'warning',
  //         title: 'Please sign in first',
  //         text: 'Redirecting to login page...',
  //       });
  //       navigate('/login');
  //       return;  
  //     }

  //     if (!reviewText || !tourRating) {
  //       showErrorAlert('Please complete all fields.');
  //       return;
  //     }  

  //     const reviewObj = {
  //       username:user?.username,
  //       reviewText,
  //       rating:tourRating
  //     }
  //     const res = await fetch(`${BASE_URL}/review/${id}`,{
  //       method:'post',
  //       headers:{
  //         'content-type':'application/json'
  //       },
  //       credentials:'include',
  //       body:JSON.stringify(reviewObj)
  //     })

  //     const result = await res.json()
  //     if(!res.ok){
  //       showErrorAlert(result.message);
  //       return
  //       //  alert(result.message);
  //     } 
  //           // Show success alert and clear inputs
  //           showSuccessAlert(result.message);
  //           reviewMsgRef.current.value = '';
  //           setTourRating(null);
      
  //     // alert(result.message)
  //   } catch (err) {
  //     // alert(err.message);
  //     showErrorAlert(err.message);

  //   }
  // };

  const submitHandler = async (e) => {
    e.preventDefault();
    const reviewText = reviewMsgRef.current.value;
  
    try {
      if (!user || user === undefined || user === null) {
        Swal.fire({
          icon: 'warning',
          title: 'Please sign in first',
          text: 'Redirecting to login page...',
        });
        navigate('/login');
        return;
      }
  
      if (!reviewText || !tourRating) {
        showErrorAlert('Please complete all fields.');
        return;
      }
  
      const reviewObj = {
        username: user?.username,
        reviewText,
        rating: tourRating,
      };
  
      const token = localStorage.getItem('auth_token'); // Get the token from localStorage
  
      const res = await fetch(`${BASE_URL}/review/${id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`, // Include the token in the Authorization header
        },
        credentials: 'include',
        body: JSON.stringify(reviewObj),
      });
  
      const result = await res.json();
      if (!res.ok) {
        showErrorAlert(result.message);
        return;
      }
  
      showSuccessAlert(result.message);
      reviewMsgRef.current.value = '';
      setTourRating(null);
    } catch (err) {
      showErrorAlert(err.message);
    }
  };
  

  useEffect(()=>{
    window.scrollTo(0,0)
  },[tour])

    const { totalRating, avgRating } = calculateAvgRating;


  return <>
    <section>
      <Container>
        {
          loading && <h4 className='text-center pt-4'>Loading.........</h4>
        }
        {
          error && <h4 className='text-center pt-4'>{error}</h4>
        }
        {
          !loading && !error &&  <Row>
          <Col lg='8'>
            <div className="tour__content">
              <img src={photo} alt="" />
              <div className="tour__info">
                <h2>{title}</h2>
                <div className='d-flex align-items-center gap-5'>
                <span className='tour__rating d-flex align-items-center gap-1'>
                    <i class="ri-star-fill" style={{'color':"var(--secondray-color)"}}></i>{avgRating === 0 ? null : avgRating}
                    {totalRating === 0 ? ('not rated') : (<span>({reviews?.length})</span>)}
                </span>
                <span>
                <i class="ri-map-pin-user-fill"></i> {address}
                </span>
                </div>
                <div className="tour_extra-details">
                  <span><i class="ri-map-pin-2-line"></i>{city}</span>
                  <span><i class="ri-money-dollar-circle-line"></i>${price}/per person</span>
                  <span><i class="ri-map-pin-time-line"></i>${distance} k/m</span>
                  <span><i class="ri-group-line"></i>{maxGroupSize} people </span>
                </div>
                <h5>Description</h5>
                <p>{desc}</p>
              </div>

              {/* ----------tour reviews section -------------- */}
              <div className="tour__reviews mt-4">
                <h4>Reviews ({reviews?.length} reviews)</h4>

                <Form action="" onSubmit={submitHandler}>
                     <div className="d-flex align-items-center gap-3 mb-4 rating__group">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span key={star} onClick={() => setTourRating(star)}>
                            {star} <i className="ri-star-s-fill"></i>
                          </span>
                        ))}
                      </div>
                  <div className="review__input">
                    <input type="text" ref={reviewMsgRef} placeholder='Share your thoughts'/>
                    <button className='btn primary__btn text-white' type='submit'>Submit</button>
                  </div>
                </Form>

                <ListGroup className='user__reviews'>
                  {
                    reviews?.map((review)=>(
                      <div className='review__item'>
                        <img src={avatar} alt="" />

                        <div className="w-100">
                          <div className="d-flex align-items-center justify-content-between">
                            <div>
                              <h5>{review.username}</h5>
                              <p>{new Date(review.createdAt).toLocaleDateString("en-US",options)}</p>
                            </div>
                            <span className='d-flex align-items-center'>
                              {review.rating}
                              <i class="ri-star-s-fill"></i>
                            </span>
                          </div>
                          <h6>{review.reviewText}</h6>
                        </div>
                      </div>
                    ))
                  }
                </ListGroup>
              </div>
              {/* ----------tour reviews section end -------------- */}
            </div>
          </Col>
          <Col lg='4'>
            <Booking tour={tour} avgRating={avgRating}/>
          </Col>
        </Row>

        }
      </Container>
    </section>
    <NewsLetter/>
  </>
}

export default TourDetails;



