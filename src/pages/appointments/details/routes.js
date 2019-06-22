import { lazy } from 'react';

export default {
  edit: lazy(() => import('./edit')),
  cancel: lazy(() => import('./edit')),
  complete: lazy(() => import('./edit')),
  recieve: lazy(() => import('./edit')),
  refund: lazy(() => import('./edit'))
};
