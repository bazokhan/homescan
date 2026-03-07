import React, { useContext } from 'react';
import { Redirect, Route } from 'react-router-dom';
import AuthContext from 'app/auth/AuthContext';

const AuthenticatedRoute = props => {
  const { isLoading, authToken } = useContext(AuthContext);
  if (isLoading) return null;
  if (!authToken) return <Redirect to="/login" />;
  return <Route {...props} />;
};

export default AuthenticatedRoute;
