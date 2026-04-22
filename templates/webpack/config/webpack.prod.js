const { merge } = require('webpack-merge');
const webpack = require('webpack');
const { createDotenvPlugin } = require('./env.plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const SpeedMeasurePlugin = require('speed-measure-webpack-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const CompressionPlugin = require('compression-webpack-plugin');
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
    new CompressionPlugin({
      algorithm: 'gzip', // 使用 gzip 算法
      test: /\.(js|css|html)$/, // 压缩 JS、CSS 和 HTML 文件
      threshold: 10240, // 仅压缩大于 10KB 的文件
      minRatio: 0.8, // 仅压缩比率大于 0.8 的文件
      deleteOriginalAssets: false, // 保留源文件
    }),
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
    minimize: true,
    minimizer: [
      '...',
      new TerserPlugin({
        parallel: true, // 多进程并行压缩
        terserOptions: {
          compress: {
            drop_console: true, // 移除 console
            drop_debugger: true, // 移除 debugger
          },
        },
      }),
      new CssMinimizerPlugin(),
    ],
    // 基于内容生成稳定的模块 ID，减少构建波动导致的缓存失效。
    moduleIds: 'deterministic',
    // 基于内容生成稳定的 chunk ID，提升长期缓存命中率。
    chunkIds: 'deterministic',
    splitChunks: {
      chunks: 'all',
      // 拆包体积策略：避免过小碎片，同时限制单个 chunk 过大。
      // 小于该值通常不拆，避免产生过多零碎请求。
      minSize: 30 * 1024,
      // 超过该值时尽量继续拆分，改善单文件下载体积。
      maxSize: 280 * 1024,
      // 允许拆分后剩余部分很小，避免因为余量限制阻止拆包。
      minRemainingSize: 0,
      // 达到该阈值时更强制地触发拆分。
      enforceSizeThreshold: 250 * 1024,
      // 放宽并发请求上限，减少因请求数限制导致的合包。
      maxAsyncRequests: 30,
      maxInitialRequests: 30,
      // 生产环境拆包策略：第三方库独立缓存，公共组件满足复用阈值后再抽离。
      cacheGroups: {
        reactVendor: {
          test: /[\\/]node_modules[\\/](react|react-dom|react-router|react-router-dom)[\\/]/,
          name: 'react-vendor',
          priority: 30,
          reuseExistingChunk: true,
        },
        uiVendor: {
          test: /[\\/]node_modules[\\/](antd|@mui|element-plus)[\\/]/,
          name: 'ui-vendor',
          priority: 25,
          reuseExistingChunk: true,
        },
        vendors: {
          // 将 node_modules 聚合到 vendors，提升跨版本缓存复用率。
          test: /[\\/]node_modules[\\/]/,
          name: 'vendors',
          // 第三方库仅在超过 50KB 时进入 vendors 子包。
          minSize: 50 * 1024,
          // 单个 vendors 子包目标不超过 180KB，便于缓存与并行下载。
          maxSize: 180 * 1024,
          priority: 20,
          //已有可复用的 chunk，就复用，不重复打包
          reuseExistingChunk: true,
        },
        componentsCommon: {
          // 仅当 common 组件被 2 个及以上 chunk 使用时才提取公共包。
          test: /[\\/]src[\\/]components[\\/]common[\\/]/,
          name: 'components-common',
          // 仅被至少 2 个 chunk 复用时才抽离，避免过度拆分。
          minChunks: 2,
          priority: 10,
          reuseExistingChunk: true,
        },
        default: false,
      },
    },
    runtimeChunk: 'single',
  },
});

module.exports = isSpeedMeasure ? new SpeedMeasurePlugin().wrap(prodConfig) : prodConfig;
