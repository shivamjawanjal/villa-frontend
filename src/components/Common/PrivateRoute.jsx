import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import Loader from './Loader';

const PrivateRoute = ({ children, ownerOnly = false }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <Loader />;

  if (!user) return <Navigate to="/login" />;

  if (ownerOnly && user.role !== 'owner') {
    return <Navigate to="/" />;
  }

  return children;
};

export default PrivateRoute;
