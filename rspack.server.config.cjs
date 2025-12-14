const path = require('path');
const { baseConfig } = require('./rspack.base.config.cjs');
const { VueLoaderPlugin } = require('vue-loader');

/** @type {import('@rspack/core').Configuration} */
module.exports = {
  mode: process.env.NODE_ENV === 'production' ? 'production' : 'development',
  entry: {
    'entry-server': './src/entry-server.ts',
  },
  output: {
    path: path.resolve(__dirname, 'dist/server'),
    filename: '[name].cjs',
    libraryTarget: 'commonjs2',
    clean: true,
  },
  target: 'node',
  externalsType: 'commonjs',
  // Only externalize core packages, NOT vue-server-renderer since we need renderToString
  externals: [/^vue$/, /^vue-router$/, /^pinia$/],
  resolve: {
    ...baseConfig.resolve,
  },
  experiments: {
    css: false,
  },
  module: {
    rules: [
      {
        test: /\.vue$/,
        loader: 'vue-loader',
      },
      {
        test: /\.ts$/,
        exclude: /node_modules/,
        loader: 'builtin:swc-loader',
        options: {
          jsc: {
            parser: {
              syntax: 'typescript',
            },
          },
        },
        type: 'javascript/auto',
      },
      {
        test: /\.css$/,
        use: ['css-loader'],
        type: 'javascript/auto',
      },
      {
        test: /\.scss$/,
        use: ['css-loader', 'sass-loader'],
        type: 'javascript/auto',
      },
    ],
  },
  plugins: [new VueLoaderPlugin()],
  optimization: {
    minimize: false,
  },
  devtool: false,
};
