import React, { Suspense } from 'react';
import { BrowserRouter, Switch, Route } from 'react-router-dom';
import { Header, Main } from 'layout';
import { GridLoader } from 'react-spinners';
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
          <Suspense fallback={<GridLoader />}>
            <Switch>
              <Route path="/login" component={routes.login} />
              <AuthenticatedRoute
                path="/appointments"
                component={routes.appointments}
              />
              <Route path="/:fof" component={routes.fof} />
              <AuthenticatedRoute path="/" component={routes.home} />
            </Switch>
          </Suspense>
        </Main>
      </BrowserRouter>
    </AuthContext.Provider>
  );
}

export default App;
