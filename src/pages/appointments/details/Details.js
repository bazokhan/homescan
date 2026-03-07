import React from 'react';
import { NavLink, Switch, Route } from 'react-router-dom';
import PropTypes from 'prop-types';
import routes from './routes';

const Details = ({ match }) => (
  <div>
    <nav>
      <NavLink to={`/appointments/${match.params.appId}/edit`}>edit</NavLink>
      <NavLink to={`/appointments/${match.params.appId}/cancel`}>
        cancel
      </NavLink>
      <NavLink to={`/appointments/${match.params.appId}/complete`}>
        complete
      </NavLink>
      <NavLink to={`/appointments/${match.params.appId}/recieve`}>
        recieve
      </NavLink>
      <NavLink to={`/appointments/${match.params.appId}/refund`}>
        refund
      </NavLink>
    </nav>
    <main>
      <p>{match.params.appId}</p>
      <Switch>
        <Route path="/appointments/:appId/edit" component={routes.edit} />
        <Route path="/appointments/:appId/cancel" component={routes.cancel} />
        <Route
          path="/appointments/:appId/complete"
          component={routes.complete}
        />
        <Route path="/appointments/:appId/recieve" component={routes.recieve} />
        <Route path="/appointments/:appId/refund" component={routes.refund} />
      </Switch>
    </main>
  </div>
);

Details.propTypes = {
  match: PropTypes.object.isRequired
};

export default Details;
