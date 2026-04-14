const { merge } = require('webpack-merge');
const webpack = require('webpack');
const { createDotenvPlugin } = require('./env.plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const SpeedMeasurePlugin = require('speed-measure-webpack-plugin');
const commonConfig = require('./webpack.common');
const isSpeedMeasure = process.env.SPEED_MEASURE === 'true';
const styleLoader = isSpeedMeasure ? 'style-loader' : MiniCssExtractPlugin.loader;

const prodConfig = merge(commonConfig, {
  mode: 'production',
  devtool: 'source-map',
  plugins: [
    createDotenvPlugin('.env.production'),
    new webpack.DefinePlugin({
      'process.env.APP_ENV': JSON.stringify(process.env.APP_ENV),
      'process.env.API_BASE_URL': JSON.stringify(process.env.API_BASE_URL),
      'process.env.APP_TITLE': JSON.stringify(process.env.APP_TITLE),
    }),
    ...(!isSpeedMeasure
      ? [
          new MiniCssExtractPlugin({
            filename: 'css/[name].[contenthash:8].css',
            chunkFilename: 'css/[name].[contenthash:8].chunk.css',
          }),
        ]
      : []),
  ],
  module: {
    rules: [
      {
        test: /\.module\.css$/i,
        use: [
          styleLoader,
          {
            loader: 'css-loader',
            options: {
              modules: {
                localIdentName: '[hash:base64:6]',
                namedExport: false,
              },
            },
          },
        ],
      },
      {
        test: /\.module\.s[ac]ss$/i,
        use: [
          styleLoader,
          {
            loader: 'css-loader',
            options: {
              modules: {
                localIdentName: '[hash:base64:6]',
                namedExport: false,
              },
            },
          },
          'sass-loader',
        ],
      },
      {
        test: /\.module\.less$/i,
        use: [
          styleLoader,
          {
            loader: 'css-loader',
            options: {
              modules: {
                localIdentName: '[hash:base64:6]',
                namedExport: false,
              },
            },
          },
          'less-loader',
        ],
      },
      {
        test: /\.css$/i,
        exclude: /\.module\.css$/i,
        use: [styleLoader, 'css-loader'],
      },
      {
        test: /\.s[ac]ss$/i,
        exclude: /\.module\.s[ac]ss$/i,
        use: [styleLoader, 'css-loader', 'sass-loader'],
      },
      {
        test: /\.less$/i,
        exclude: /\.module\.less$/i,
        use: [styleLoader, 'css-loader', 'less-loader'],
      },
    ],
  },
  optimization: {
    splitChunks: {
      chunks: 'all',
    },
    runtimeChunk: 'single',
  },
});

module.exports = isSpeedMeasure ? new SpeedMeasurePlugin().wrap(prodConfig) : prodConfig;
