import loadable from 'app/routes/loadable';

export default {
  create: loadable(import('./create')),
  details: loadable(import('./details')),
  list: loadable(import('./list'))
};
