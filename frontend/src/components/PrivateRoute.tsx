import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const PrivateRoute: React.FC = () => {
  // 1. Checks the token from localStorage
  const token = localStorage.getItem('token');

  // 2. If a token exists, allow the user
  if (token) {
    // 'Outlet' represents the child route (e.g., <DashboardPage />)
    return <Outlet />; 
  }

  // 3. If there is no token, redirect to the login page
  return <Navigate to="/login" replace />;
};

export default PrivateRoute;