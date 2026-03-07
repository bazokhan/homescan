import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import AuthContext from 'app/auth/AuthContext';

const Header = () => {
  const { isLoading, authToken, logout } = useContext(AuthContext);

  if (isLoading) return null;

  return (
    <nav>
      {authToken ? (
        <button type="button" onClick={logout}>
          Log Out
        </button>
      ) : (
        <Link to="/login">Login</Link>
      )}
      <NavLink to="/appointments">Appointments</NavLink>
      <NavLink to="/accounting">Accounting</NavLink>
      <NavLink to="/">Home</NavLink>
    </nav>
  );
};

export default Header;
