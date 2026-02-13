import React from 'react';
import propTypes from 'prop-types';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

function ProtectedRoute({ children }) {
  const isLoggedIn = useSelector(state => state.auth.login);
  return isLoggedIn ? children : <Navigate to="/" replace />;
}

ProtectedRoute.propTypes = {
  children: propTypes.node.isRequired,
};

export default ProtectedRoute;
