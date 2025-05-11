// webpack.config.js
const { merge } = require('webpack-merge');
const commonConfig = require('./webpack.common.js');

module.exports = (envVars) => {
  const { env } = envVars; // Get the environment variable
  const envConfig = require(`./webpack.${env}.js`); // Load the corresponding config file (dev or prod)
  const config = merge(commonConfig, envConfig); // Merge common and environment-specific config
  return config;
};
