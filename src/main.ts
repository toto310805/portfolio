import { AtlasRouter } from 'atlas-web/router';
import { AppView } from './views/AppView';

new AtlasRouter({
  rootId: 'app',
  basePath: import.meta.env.BASE_URL,
  routes: [{ path: '/', view: AppView }]
});
