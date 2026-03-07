import { lazy } from 'react';

export default {
  home: lazy(() => import('pages/home')),
  login: lazy(() => import('pages/login')),
  appointments: lazy(() => import('pages/appointments')),
  fof: lazy(() => import('pages/fof')),
  signup: lazy(() => import('pages/signup')),
  accounting: lazy(() => import('pages/accounting'))
};
