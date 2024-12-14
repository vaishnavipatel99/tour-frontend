import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import { Route, Routes } from 'react-router-dom';
import '../../styles/admindashboard.css';
import { FcHome } from "react-icons/fc";
import CountUp from 'react-countup';
import axios from 'axios';
import { BASE_URL } from '../../utils/config';
import Tourmanagement from './TourManagement.jsx';
import Usermanagement from './UserManagement.jsx';
import Bookingmanagement from './BookingManagement.jsx';
import { CgCopy } from "react-icons/cg";
import { GiWorld } from 'react-icons/gi';
import { FaUsers } from 'react-icons/fa';
import { AiOutlineComment } from 'react-icons/ai';

const AdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    totalTours: 0,
    totalUsers: 0,
    bookedTours: 0,

    totalReviews: 0,
  });

  const token = localStorage.getItem('auth_token');


  //function for count the total tours on the portal
  const fetchTotalTours = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/admin/tour`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const totalTours = response.data.data.length;
      setDashboardData(prevData => ({
        ...prevData,
        totalTours: totalTours,
      }));
    } catch (error) {
      console.error('Error fetching total tours:', error);
    }
  };


  //function for count the total Users
  const fetchTotalUsers = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/users`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const totalUsers = response.data.length;
      setDashboardData(prevData => ({
        ...prevData,
        totalUsers: totalUsers,
      }));
    } catch (error) {
      console.error('Error fetching total users:', error);
    }
  };


  //function for count the total bookings
  const fetchTotalBookedTours = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/admin/bookings`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const totalBookedTours = response.data.data.length;
      setDashboardData(prevData => ({
        ...prevData,
        bookedTours: totalBookedTours,
      }));
    } catch (error) {
      console.error('Error fetching total booked tours:', error);
    }
  };


  //function for count the total reviews
  const fetchTotalReviews = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/admin/reviews`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const totalReviews = response.data.data.length;
      setDashboardData(prevData => ({
        ...prevData,
        totalReviews: totalReviews,
      }));
    } catch (error) {
      console.error('Error fetching total reviews:', error);
    }
  };

  useEffect(() => {
    fetchTotalTours();
    fetchTotalUsers();
    fetchTotalBookedTours();
    fetchTotalReviews();
  }, []);

  const maxUsers = 40;
  const maxTours = 90;
  const maxBookedTours = 40;
  const maxReviews = 50;

  return (
    <div className="admin-dashboard d-flex" style={{ height: '100vh' }}>
      <Sidebar />
      <div className="main-content flex-grow-1 d-flex flex-column" style={{ backgroundColor: "#f2edf3" }}>
        <div className="page-header py-5 mx-4">
          <h3 className="page-title mx-3">
            <span className="page-title-icon me-2">
              <FcHome />
            </span>Dashboard
          </h3>
        </div>

        <div className="content-wrapper d-flex flex-column p-4">
          <div className="hero_sec d-flex justify-content-center align-items-center mb-4">
            <div className="container-fluid">
              <div className="row g-4">

                {/* TOTAL TOURS Card */}
                <div className="col-lg-3 col-md-6">
                  <div className="card total-tours rounded-2 shadow-lg p-3 d-flex flex-grow-1 stretch-card grid-margin bg-danger">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h3 className="fs-4 text-black-50 mb-2 fw-semibold">TOTAL TOURS</h3>
                        <strong className="fs-3">
                          <CountUp start={0} end={dashboardData.totalTours} duration={5} separator="," />
                        </strong>
                      </div>
                      <div className="icon rounded-circle p-3 fs-1">
                        <i className="text-white"> <GiWorld /></i>
                      </div>
                    </div>
                    <p className="text-50 mt-5 fw-semibold">
                      <a href="#" className="text-light text-decoration-none fw-bold">+55%</a> since yesterday
                    </p>
                    {/* Progress bar with gradient */}
                    <div className="progress mt-3">
                      <div
                        className="progress-bar"
                        role="progressbar"
                        style={{
                          width: `${(dashboardData.totalTours / maxTours) * 100}%`,
                          background: "linear-gradient(90deg,#1F1C18,#8E0E00)",
                          border: "none"
                        }}
                        aria-valuenow={(dashboardData.totalTours / maxTours) * 100}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      ></div>
                    </div>
                  </div>
                </div>

                {/* TOTAL USERS Card */}
                <div className="col-lg-3 col-md-6">
                  <div className="card total-users rounded-2 shadow-lg p-3 stretch-card grid-margin d-flex flex-column h-100 bg-success">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h3 className="fs-4 text-black-50 mb-2 fw-semibold">TOTAL USERS</h3>
                        <strong className="fs-3">
                          <CountUp start={0} end={dashboardData.totalUsers} duration={5} separator="," />
                        </strong>
                      </div>
                      <div className="icon rounded-circle p-3 fs-1">
                        <i className="text-white"><FaUsers /></i>
                      </div>
                    </div>
                    <p className="text-50 mt-5 fw-semibold">
                      <a href="#" className="text-light text-decoration-none fw-bold">+30%</a> since yesterday
                    </p>
                    {/* Progress bar with gradient */}
                    <div className="progress mt-3">
                      <div
                        className="progress-bar"
                        role="progressbar"
                        style={{
                          width: `${(dashboardData.totalUsers / maxUsers) * 100}%`,
                          background: "linear-gradient(90deg, #061700, #52c234)"
                        }}
                        aria-valuenow={(dashboardData.totalUsers / maxUsers) * 100}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      ></div>
                    </div>
                  </div>
                </div>

                {/* BOOKED TOURS Card */}
                <div className="col-lg-3 col-md-6">
                  <div className="card rounded-2 shadow-lg p-3 stretch-card grid-margin d-flex flex-column h-100 bg-info">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h3 className="fs-4 text-black-50 mb-2 fw-semibold">BOOKED TOURS</h3>
                        <strong className="fs-3">
                          <CountUp start={0} end={dashboardData.bookedTours} duration={5} separator="," />
                        </strong>
                      </div>
                      <div className="icon rounded-circle p-3 fs-1">
                        <i className="text-white"><CgCopy /></i>
                      </div>
                    </div>
                    <p className="text-50 mt-5 fw-semibold">
                      <a href="#" className="text-light text-decoration-none fw-bold">+15%</a> since yesterday
                    </p>
                    {/* Progress bar with gradient */}
                    <div className="progress mt-3">
                      <div
                        className="progress-bar"
                        role="progressbar"
                        style={{
                          width: `${(dashboardData.bookedTours / maxBookedTours) * 100}%`,
                          background: "linear-gradient(90deg, #000046, #1CB5E0)"
                        }}
                        aria-valuenow={(dashboardData.bookedTours / maxBookedTours) * 100}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      ></div>
                    </div>
                  </div>
                </div>

                {/* TOTAL REVIEWS Card */}
                <div className="col-lg-3 col-md-6">
                  <div className="card total-reviews rounded-2 shadow-lg p-3 stretch-card grid-margin d-flex flex-column h-100 bg-warning">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h3 className="fs-4 text-black-50 mb-2 fw-semibold">TOTAL REVIEWS</h3>
                        <strong className="fs-3">
                          <CountUp start={0} end={dashboardData.totalReviews} duration={5} separator="," />
                        </strong>
                      </div>
                      <div className="icon rounded-circle p-3 fs-1">
                        <i className="text-white"><AiOutlineComment /></i>
                      </div>
                    </div>
                    <p className="text-50 mt-5 fw-semibold">
                      <a href="#" className="text-light text-decoration-none fw-bold">+20%</a> since yesterday
                    </p>
                    {/* Progress bar with gradient */}
                    <div className="progress mt-3">
                      <div
                        className="progress-bar"
                        role="progressbar"
                        style={{
                          width: `${(dashboardData.totalReviews / maxReviews) * 100}%`,
                          background: "linear-gradient(90deg, #ffe259, #ffa751)"
                        }}
                        aria-valuenow={(dashboardData.totalReviews / maxReviews) * 100}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      ></div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          <Routes>
            <Route path="/tourmanagement" element={<Tourmanagement />} />
            <Route path="/usermanagement" element={<Usermanagement />} />
            <Route path="/bookingmanagement" element={<Bookingmanagement />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
