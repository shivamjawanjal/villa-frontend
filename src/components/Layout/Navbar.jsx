import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import ThemeToggle from '../Common/ThemeToggle';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">🏡 Villa Rental</Link>
      </div>
      <div className="navbar-menu">
        <Link to="/villa">Villa</Link>
        <Link to="/about">About Developer</Link>
        {user ? (
          <>
            {user.role === 'owner' && <Link to="/dashboard">Dashboard</Link>}
            <Link to="/history">History</Link>
            <Link to="/profile">Profile</Link>
            <button onClick={handleLogout} className="btn btn-danger btn-sm">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
        <ThemeToggle />
      </div>
    </nav>
  );
};

export default Navbar;