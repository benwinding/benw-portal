const path = require('path');

module.exports = {
  mode: "production",
  entry: path.join(__dirname, "app.js"),
  // devtool: 'eval-source-map',
  module: {
    rules: [
      {
        test: /\.?js$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: [
              "@babel/preset-env",
              ["@babel/preset-react", { runtime: "classic" }],
            ],
          },
        },
      },
    ]
  },
  output: {
    path: path.resolve(__dirname, "out"),
  },
};
