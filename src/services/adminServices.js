import axios from 'axios';

const BASE_URL = 'https://tour-backend-z55f.onrender.com/api/v1';

// Admin login
export const adminLogin = (email, password) => {
  return axios.post(`${BASE_URL}/admin/login`, { email, password });
};

// Insert new tour
export const insertTour = (tourData, token) => {
  return axios.post(`${BASE_URL}/admin/tour`, tourData, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
};

// Update tour
export const updateTour = (tourId, updatedData, token) => {
  return axios.put(`${BASE_URL}/admin/tour/${tourId}`, updatedData, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
};

// Delete tour
export const deleteTour = (tourId, token) => {
  return axios.delete(`${BASE_URL}/admin/tour/${tourId}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
};
