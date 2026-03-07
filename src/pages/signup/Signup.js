import React, { useState, useContext } from 'react';
import { Redirect } from 'react-router-dom';
import { useMutation } from 'react-apollo-hooks';
import AuthContext from 'app/auth/AuthContext';
import loginGql from './gql/login.gql';

const Signup = () => {
  const { isLoading, authToken, login } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const loginMutation = useMutation(loginGql);

  const handleLoginSubmit = e => {
    e.preventDefault();
    loginMutation({
      variables: { email, password },
      update: (_, { data }) => {
        setError(null);
        login(data.login);
      }
    }).catch(setError);
  };

  const handleSignupSubmit = e => {
    e.preventDefault();
  };

  if (isLoading) {
    return <div>Loading..</div>;
  }
  if (authToken) {
    return <Redirect exact to="/" />;
  }

  return (
    <div>
      <form onSubmit={handleSignupSubmit || handleLoginSubmit}>
        <input
          placeholder="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <input
          placeholder="password"
          type="password"
          required
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button type="submit">Sign Up</button>
      </form>
      {error && <div>{error.message}</div>}
    </div>
  );
};

export default Signup;
