// webpack.common.js
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const webpack = require('webpack');
require('dotenv').config(); // Load environment variables from .env

module.exports = {
  entry: path.resolve('./src/index.tsx'), // Entry file for your app
  resolve: {
    extensions: ['.tsx', '.ts', '.js'], // Resolving TypeScript and JavaScript extensions
  },
  module: {
    rules: [
      // Rule for handling workers
      {
        test: /pdf\.worker\.js$/,
        use: 'worker-loader',
      },
      // Rule for processing .tsx and .ts files
      {
        test: /\.(ts|js)x?$/,
        exclude: /node_modules/,
        use: [
          {
            loader: 'babel-loader',
          },
        ],
      },
      // Rule for CSS files
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
      // Rule for SCSS files
      {
        test: /\.scss$/,
        use: [
          'style-loader', // Injects styles into the DOM
          'css-loader',   // Interprets @import and url() like import/require()
          'sass-loader',  // Compiles Sass to CSS
        ],
      },
      // Rule for image assets (png, jpeg, gif, etc.)
      {
        test: /\.(?:ico|gif|png|jpg|jpeg)$/i,
        type: 'asset/resource',
      },
      // Rule for fonts and icons
      {
        test: /\.(woff(2)?|eot|ttf|otf|svg)$/i,
        type: 'asset/inline',
      },
    ],
  },
  output: {
    path: path.resolve(__dirname, 'build'),
    filename: 'bundle.js',
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, 'public', 'index.html'), // Reference to your index.html template
    }),
    new webpack.DefinePlugin({
      'process.env': {
        'REACT_APP_API_URL': JSON.stringify(process.env.REACT_APP_API_URL),
        'REACT_APP_ANOTHER_VARIABLE': JSON.stringify(process.env.REACT_APP_ANOTHER_VARIABLE),
      },
    }),
  ],
  stats: 'errors-only',
};
