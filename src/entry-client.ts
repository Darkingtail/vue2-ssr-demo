import { createApp } from './main';

const { app, router, pinia } = createApp();

// Restore Pinia state from SSR
if (window.__PINIA_STATE__) {
  pinia.state.value = JSON.parse(window.__PINIA_STATE__);
}

// Wait for router to be ready before mounting
router.onReady(() => {
  app.$mount('#app');
});
