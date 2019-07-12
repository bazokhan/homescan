import React, { Suspense } from 'react';
import { BrowserRouter, Switch, Route } from 'react-router-dom';
import { Header, Main } from 'layout';
import { GridLoader } from 'react-spinners';

// Firebase App (the core Firebase SDK) is always required and must be listed first
import * as firebase from 'firebase/app';

// Add the Firebase products that you want to use
import 'firebase/auth';
import 'firebase/firestore';

import AuthContext from './auth/AuthContext';
import routes from './routes/routes';
import AuthenticatedRoute from './routes/AuthenticatedRoute';
import useAuthToken from './auth/useAuthToken';
import { serverConfig } from './constants';

// Initialize Firebase
firebase.initializeApp(serverConfig);
console.log(firebase);

const FirebaseContext = React.createContext();

const useFirebaseContext = () => {
  return React.useContext(FirebaseContext);
};

function App() {
  const contextValue = useAuthToken();
  return (
    <FirebaseContext.Provider value={firebase}>
      <AuthContext.Provider value={contextValue}>
        <BrowserRouter>
          <Header />
          <Main>
            <Suspense fallback={<GridLoader />}>
              <Switch>
                <Route path="/signup" component={routes.signup} />
                <Route path="/login" component={routes.login} />
                <AuthenticatedRoute
                  path="/appointments"
                  component={routes.appointments}
                />
                <AuthenticatedRoute
                  path="/accounting"
                  component={routes.accounting}
                />
                <Route path="/:fof" component={routes.fof} />
                <AuthenticatedRoute path="/" component={routes.home} />
              </Switch>
            </Suspense>
          </Main>
        </BrowserRouter>
      </AuthContext.Provider>
    </FirebaseContext.Provider>
  );
}

export { useFirebaseContext };
export default App;
