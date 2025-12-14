const path = require('path');
const rspack = require('@rspack/core');

const rootDir = path.resolve(__dirname, '..');
const clientConfig = require(path.join(rootDir, 'rspack.client.config.cjs'));
const serverConfig = require(path.join(rootDir, 'rspack.server.config.cjs'));

const target = process.argv[2]; // 'client' or 'server' or 'all'

function build(config, name) {
  return new Promise((resolve, reject) => {
    console.log(`\n📦 Building ${name}...`);
    const compiler = rspack(config);
    compiler.run((err, stats) => {
      if (err) {
        console.error(`❌ ${name} build failed:`, err);
        reject(err);
        return;
      }
      if (stats.hasErrors()) {
        console.error(stats.toString({ colors: true }));
        reject(new Error(`${name} build has errors`));
        return;
      }
      console.log(stats.toString({ colors: true, chunks: false, modules: false }));
      console.log(`✅ ${name} build successful!`);
      compiler.close((closeErr) => {
        if (closeErr) console.error(closeErr);
        resolve();
      });
    });
  });
}

async function main() {
  try {
    if (target === 'client' || target === 'all' || !target) {
      await build(clientConfig, 'client');
    }
    if (target === 'server' || target === 'all' || !target) {
      await build(serverConfig, 'server');
    }
    console.log('\n🎉 Build complete!');
  } catch (e) {
    console.error('Build failed:', e.message);
    process.exit(1);
  }
}

main();
