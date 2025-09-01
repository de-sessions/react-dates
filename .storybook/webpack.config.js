const path = require('path');

module.exports = ({ config }) => {
  // Add rule to handle modern JavaScript syntax in node_modules
  config.module.rules.unshift(
    {
      test: /\.js$/,
      include: /node_modules\/react-draggable/,
      use: {
        loader: 'babel-loader',
        options: {
          presets: [
            ['@babel/preset-env', {
              targets: {
                browsers: ['last 2 versions']
              }
            }]
          ],
          plugins: [
            '@babel/plugin-transform-optional-chaining',
            '@babel/plugin-transform-nullish-coalescing-operator'
          ]
        }
      }
    },
    {
      test: /\.s?css$/,
      use: ['style-loader', 'raw-loader', 'sass-loader'],
      include: [path.resolve(__dirname, '../css/')],
    },
    {
      test: /\.svg$/,
      use: [
        {
          loader: 'babel-loader',
          query: {
            presets: ['airbnb'],
          },
        },
      ],
    },
    {
      test: /\.jsx$/,
      use: [
        {
          loader: 'babel-loader',
          query: {
            presets: ['airbnb'],
          },
        },
      ],
    },
  );
  config.resolve.extensions = ['.js', '.jsx'];
  return config;
};
