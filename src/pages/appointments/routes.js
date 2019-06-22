import { lazy } from 'react';

export default {
  create: lazy(() => import('./create')),
  details: lazy(() => import('./details')),
  list: lazy(() => import('./list'))
};
