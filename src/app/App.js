import React, { Suspense } from 'react';
import { BrowserRouter, Switch, Route } from 'react-router-dom';
import { Header, Main } from 'layout';
import AuthContext from './auth/AuthContext';
import routes from './routes/routes';
import AuthenticatedRoute from './routes/AuthenticatedRoute';
import useAuthToken from './auth/useAuthToken';

function App() {
  const contextValue = useAuthToken();
  return (
    <AuthContext.Provider value={contextValue}>
      <BrowserRouter>
        <Header />
        <Main>
          <Suspense fallback={<div />}>
            <Switch>
              <Route path="/login" component={routes.login} />
              <AuthenticatedRoute path="/" component={routes.home} />
            </Switch>
          </Suspense>
        </Main>
      </BrowserRouter>
    </AuthContext.Provider>
  );
}

export default App;
