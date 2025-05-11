// webpack.dev.js
const webpack = require('webpack');
const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');

module.exports = {
  mode: 'development',
  devtool: 'cheap-module-source-map',
  devServer: {
    historyApiFallback: true, // For React Router support
    hot: true, // Enable hot module replacement
    open: true, // Open browser automatically
    port: 3000, // Port to run the dev server
  },
  plugins: [
    new ReactRefreshWebpackPlugin(), // React refresh for hot-reloading in dev
    new webpack.DefinePlugin({
      'process.env.name': JSON.stringify('Vishwas'), // Example environment variable for dev
    }),
  ],
};
