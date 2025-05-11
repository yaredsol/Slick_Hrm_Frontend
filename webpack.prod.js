// webpack.prod.js
const webpack = require('webpack');

module.exports = {
  mode: 'production',
  devtool: 'source-map', // Enables source maps in production for debugging
  plugins: [
    new webpack.DefinePlugin({
      'process.env.name': JSON.stringify('Codevolution'), // Example environment variable for prod
    }),
  ],
};
