// import React, { useRef, useEffect, useContext } from 'react';
// import { Button, Container, Row } from 'reactstrap';
// import { NavLink, Link, useNavigate } from 'react-router-dom';
// import logo from '../../assets/images/logo.png';
// import './header.css';
// import { AuthContext } from './../../context/AuthContext';
// import 'bootstrap/dist/css/bootstrap.min.css';

// const nav__links = [
//   {
//     path: '/home',
//     display: 'Home',
//   },
//   {
//     path: '/about',
//     display: 'About',
//   },
//   {
//     path: '/tours',
//     display: 'Tours',
//   },
// ];

// export const Header = () => {
//   const headerRef = useRef(null);
//   const menuRef = useRef(null);
//   const navigate = useNavigate();
//   const { user, dispatch } = useContext(AuthContext);

//   const logout = () => {
//     dispatch({ type: 'LOGOUT' });
//     navigate('/');
//   };

//   const stickyHeaderFunc = () => {
//     window.addEventListener('scroll', () => {
//       if (document.body.scrollTop > 80 || document.documentElement.scrollTop > 80) {
//         headerRef.current.classList.add('sticky__header');
//       } else {
//         headerRef.current.classList.remove('sticky__header');
//       }
//     });
//   };

//   useEffect(() => {
//     stickyHeaderFunc();
//     return () => window.removeEventListener('scroll', stickyHeaderFunc);
//   }, []);

//   const toggleMenu = () => menuRef.current.classList.toggle('show__menu');

//   return (
//     <header className="header" ref={headerRef}>
//       <Container>
//         <Row>
//           <div className="nav_wrapper d-flex align-items-center justify-content-between">
//             {/*-------------logo-------------*/}
//             <div className="logo">
//               <a href="/">
//                 <img src={logo} alt="" />
//               </a>
//             </div>
//             {/*-------------logo end-------------*/}
//             {/*-------------menu start-------------*/}
//             <div className="navigation" ref={menuRef} onClick={toggleMenu}>
//               <ul className="menu d-flex align-items-center gap-5">
//                 {nav__links.map((item, index) => (
//                   <li className="nav__item" key={index}>
//                     <NavLink to={item.path} className={(navClass) => (navClass.isActive ? 'active__link' : '')}>
//                       {item.display}
//                     </NavLink>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//             {/*-------------menu end-------------*/}
//             <div className="nav_right d-flex align-items-center gap-3">
//               <div className="nav_btns d-flex align-items-center gap-3">
//                 {user ? (
//                   <>
//                     <h5 className="mb-0 user-name">{user.username}</h5>
//                     <Button className="btn btn-warning logout-btn" onClick={logout}>
//                       Logout
//                     </Button>
//                   </>
//                 ) : (
//                   <>
//                     <Button className="btn secondary__btn">
//                       <Link to="/login">Login</Link>
//                     </Button>
//                     <Button className="btn primary__btn">
//                       <Link to="/register">Register</Link>
//                     </Button>
//                   </>
//                 )}
//               </div>
//               <span className="mobile__menu" onClick={toggleMenu}>
//                 <i className="ri-menu-line"></i>
//               </span>
//             </div>
//           </div>
//         </Row>
//       </Container>
//     </header>
//   );
// };


import React, { useRef, useEffect, useContext } from 'react';
import { Container, Row } from 'reactstrap';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import logo from '../../assets/images/logo.png';
import './header.css';
import { AuthContext } from './../../context/AuthContext';
import avatar from '../../assets/images/avatar.jpg'; // Profile avatar image

const nav__links = [
  {
    path: '/home',
    display: 'Home'
  },
  {
    path: '/about',
    display: 'About'
  },
  {
    path: '/tours',
    display: 'Tours'
  }
];

export const Header = () => {
  const headerRef = useRef(null);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const { user, dispatch } = useContext(AuthContext);

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
    navigate('/');
  };

  const stickyHeaderFunc = () => {
    window.addEventListener('scroll', () => {
      if (document.body.scrollTop > 80 || document.documentElement.scrollTop > 80) {
        headerRef.current.classList.add('sticky__header');
      } else {
        headerRef.current.classList.remove('sticky__header');
      }
    });
  };

  useEffect(() => {
    stickyHeaderFunc();
    return () => window.removeEventListener('scroll', stickyHeaderFunc);
  }, []);

  const toggleMenu = () => menuRef.current.classList.toggle('show__menu');

  return (
    <header className='header shadow-md' ref={headerRef}>
      <Container>
        <Row>
          <div className="nav_wrapper d-flex align-items-center justify-content-between">
            {/*-------------logo-------------*/}
            <div className="logo">
              <a href='/'>
                <img src={logo} alt="Logo" />
              </a>
            </div>
            {/*-------------logo end-------------*/}
            {/*-------------menu start-------------*/}
            <div className="navigation" ref={menuRef} onClick={toggleMenu}>
              <ul className="menu d-flex align-items-center gap-5">
                {nav__links.map((item, index) => (
                  <li className="nav__item" key={index}>
                    <NavLink to={item.path} className={navClass => navClass.isActive ? "active__link" : ""}>
                      {item.display}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
            {/*-------------menu end-------------*/}
            <div className="nav_right d-flex align-items-center gap-4">
              <div className="nav_btns d-flex align-items-center gap-4">
                {user ? (
                  <>
                    {/* Profile Dropdown using regular Bootstrap */}
                    <div className="dropdown">
                      <button className="btn btn-secondary dropdown-toggle d-flex align-items-center shadow-md" type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false">
                        <img src={avatar} alt="Profile" className="rounded-circle" style={{ width: '40px', height: '40px' }} />
                        <span className="ms-2">{user.username}</span>
                      </button>
                      <ul className="dropdown-menu dropdown-menu-start dropdown-toggle-split shadow-md ">
                        <li>
                          <a className="dropdown-item text-danger fw-semibold fs-5 shadow-lg " onClick={logout} href='/'>
                            <i className="ri-logout-box-line"></i> Logout
                          </a>
                        </li>
                      </ul>
                    </div>
                  </>
                ) : (
                  <>
                    <button className="btn secondary__btn">
                      <Link to='/login'>Login</Link>
                    </button>
                    <button className="btn primary__btn">
                      <Link to='/register'>Register</Link>
                    </button>
                  </>
                )}
              </div>
              <span className="mobile__menu" onClick={toggleMenu}>
                <i className="ri-menu-line"></i>
              </span>
            </div>
          </div>
        </Row>
      </Container>
    </header>
  );
};


