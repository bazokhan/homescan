import loadable from 'app/routes/loadable';

export default {
  edit: loadable(import('./edit')),
  cancel: loadable(import('./edit')),
  complete: loadable(import('./edit')),
  recieve: loadable(import('./edit')),
  refund: loadable(import('./edit'))
};
