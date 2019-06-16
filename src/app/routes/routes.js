import loadable from './loadable';

export default {
  home: loadable(import('../../pages/home')),
  login: loadable(import('../../pages/login')),
  appointments: loadable(import('../../pages/appointments'))
};
