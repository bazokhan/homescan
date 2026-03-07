import React from 'react';
import { NavLink, Switch, Route } from 'react-router-dom';
import routes from './routes';

const Appointments = () => (
  <div>
    <nav>
      <NavLink to="/appointments">all appointments</NavLink>
      <NavLink to="/appointments/create">create</NavLink>
      <NavLink to="/appointments/123">details</NavLink>
    </nav>
    <main>
      <Switch>
        <Route path="/appointments/create" component={routes.create} />
        <Route path="/appointments/:appId" component={routes.details} />
        <Route path="/appointments" component={routes.list} />
      </Switch>
    </main>
  </div>
);

export default Appointments;
