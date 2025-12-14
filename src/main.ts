import type { Pinia } from 'pinia';
import { createPinia, PiniaVuePlugin } from 'pinia';
import Vue from 'vue';
import type VueRouter from 'vue-router';
import App from './App.vue';
import { createRouter } from './router';

Vue.use(PiniaVuePlugin);

export interface AppContext {
  app: Vue;
  router: VueRouter;
  pinia: Pinia;
}

export function createApp(): AppContext {
  const router = createRouter();
  const pinia = createPinia();

  const app = new Vue({
    router,
    pinia,
    render: (h) => h(App),
  });

  return { app, router, pinia };
}
