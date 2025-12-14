import { createApp } from './main';

// Use createRenderer from vue-server-renderer (CJS compatible)
const vueServerRenderer = require('vue-server-renderer');
const renderer = vueServerRenderer.createRenderer();

export interface RenderResult {
  html: string;
  piniaState: string;
}

export async function render(url: string): Promise<RenderResult> {
  const { app, router, pinia } = createApp();

  // Push URL and wait for router to be ready
  router.push(url);
  await new Promise<void>((resolve) => router.onReady(resolve));

  // Render app to string using the renderer instance
  const html = await renderer.renderToString(app);

  // Serialize Pinia state
  const piniaState = JSON.stringify(pinia.state.value);

  return { html, piniaState };
}
