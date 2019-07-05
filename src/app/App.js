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

// TODO: Replace the following with your app's Firebase project configuration
const firebaseConfig = {
  apiKey: 'AIzaSyA_mOM3RmrLmvspdcLGqyrj4GckCjg4V0I',
  authDomain: 'homescan-pro.firebaseapp.com',
  databaseURL: 'https://homescan-pro.firebaseio.com',
  projectId: 'homescan-pro',
  storageBucket: 'homescan-pro.appspot.com',
  messagingSenderId: '69369914',
  appId: '1:69369914:web:f23b5b5a9d32eccf'
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
console.log(firebase);

function App() {
  const contextValue = useAuthToken();
  return (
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
