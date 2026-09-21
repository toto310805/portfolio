import { AtlasRouter } from 'atlas-web/router';
import { AppView } from './views/AppView';

new AtlasRouter({
  rootId: 'app',
  routes: [{ path: '/', view: AppView }]
});