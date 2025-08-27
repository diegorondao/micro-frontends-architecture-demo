import { registerApplication, start } from 'single-spa';

registerApplication({
  name: 'mfe-header',
  app: () => System.import('mfe-header'),
  activeWhen: ['/'],
});

registerApplication({
  name: 'mfe-dashboard',
  app: () => System.import('mfe-dashboard'),
  activeWhen: ['/'],
});

registerApplication({
  name: 'mfe-profile',
  app: () => System.import('mfe-profile'),
  activeWhen: ['/'],
});

start();
