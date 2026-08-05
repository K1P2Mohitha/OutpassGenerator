import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const ProtectedRoute = ({ children, allowedRoles }) => {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return <Navigate to="/student-login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    // Redirect based on actual role
    if (currentUser.role === 'STUDENT') return <Navigate to="/student-dashboard" replace />;
    if (currentUser.role === 'ADMIN') return <Navigate to="/admin-dashboard" replace />;
    if (currentUser.role === 'SECURITY') return <Navigate to="/security-dashboard" replace />;
    return <Navigate to="/" replace />;
  }

  return children;
};
