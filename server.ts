import express from 'express';
import fs from 'fs';
import { createRequire } from 'module';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const isProd = process.env.NODE_ENV === 'production';

async function createServer() {
  const app = express();

  const template = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');

  // Serve static files
  app.use('/js', express.static(path.resolve(__dirname, 'dist/client/js')));
  app.use('/css', express.static(path.resolve(__dirname, 'dist/client/css')));

  // Read client assets if build exists
  const clientJsDir = path.resolve(__dirname, 'dist/client/js');

  if (!fs.existsSync(clientJsDir)) {
    console.error('❌ No build found. Run "pnpm build" first.');
    process.exit(1);
  }

  const jsFiles = fs
    .readdirSync(clientJsDir)
    .filter((f) => f.endsWith('.js') && !f.endsWith('.map'));
  const vendorFile = jsFiles.find((f) => f.startsWith('vendor.')) || '';
  const clientFile = jsFiles.find((f) => f.startsWith('client.')) || '';

  // Load server bundle using require (CommonJS)
  const serverBundlePath = path.resolve(__dirname, 'dist/server/entry-server.cjs');
  const serverEntry = require(serverBundlePath);
  const render = serverEntry.render;

  if (!render) {
    console.error('❌ render function not found in server bundle');
    console.error('   Available exports:', Object.keys(serverEntry));
    process.exit(1);
  }

  console.log(
    isProd ? '🚀 Running in production mode' : '⚠️  Development mode - serving built files'
  );
  if (!isProd) {
    console.log('   Run "pnpm build" to update after code changes');
  }

  // Handle all routes
  app.get('*', async (req, res) => {
    try {
      const url = req.originalUrl;

      // Render Vue app
      const { html, piniaState } = await render(url);

      // Build script tags
      const scripts = `
        <script src="/js/${vendorFile}"></script>
        <script src="/js/${clientFile}"></script>
      `;

      // Inject rendered content into template
      const finalHtml = template
        .replace('<!--app-html-->', html)
        .replace('<!--pinia-state-->', piniaState.replace(/</g, '\\u003c'))
        .replace('<!--scripts-->', scripts);

      res.status(200).set({ 'Content-Type': 'text/html' }).end(finalHtml);
    } catch (e) {
      console.error('SSR Error:', e);
      res.status(500).end('Internal Server Error');
    }
  });

  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`\n🌐 Server running at http://localhost:${port}`);
    console.log('   Try visiting:');
    console.log(`   - http://localhost:${port}/`);
    console.log(`   - http://localhost:${port}/about`);
    console.log(`   - http://localhost:${port}/counter`);
  });
}

createServer();
