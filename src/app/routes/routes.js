import { lazy } from 'react';

export default {
  home: lazy(() => import('pages/home')),
  login: lazy(() => import('pages/login'))
};
