const { merge } = require('webpack-merge');
const webpack = require('webpack');
const { createDotenvPlugin } = require('./env.plugin');
const commonConfig = require('./webpack.common');
const os = require('node:os');
const bootTime = Date.now();
function getNetworkIPv4() {
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) return net.address;
    }
  }
  return null;
}
module.exports = merge(commonConfig, {
  mode: 'development',
  devtool: 'eval-cheap-module-source-map',
  cache: {
    type: 'filesystem',
    name: 'dev-cache',
    // 默认缓存目录为 node_modules/.cache/webpack
    // cacheDirectory: path.resolve(__dirname, 'node_modules/.cache/webpack'),
    buildDependencies: {
      config: [__filename, require.resolve('./webpack.common')],
    },
  },
  plugins: [
    createDotenvPlugin('.env.development'),
    new webpack.DefinePlugin({
      'process.env.APP_ENV': JSON.stringify(process.env.APP_ENV),
      'process.env.API_BASE_URL': JSON.stringify(process.env.API_BASE_URL),
      'process.env.APP_TITLE': JSON.stringify(process.env.APP_TITLE),
    }),
  ],
  module: {
    rules: [
      {
        test: /\.module\.css$/i,
        use: [
          'style-loader',
          {
            loader: 'css-loader',
            options: {
              modules: {
                localIdentName: '[name]__[local]__[hash:base64:5]',
                namedExport: false,
              },
            },
          },
        ],
      },
      {
        test: /\.module\.s[ac]ss$/i,
        use: [
          'style-loader',
          {
            loader: 'css-loader',
            options: {
              modules: {
                localIdentName: '[name]__[local]__[hash:base64:5]',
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
          'style-loader',
          {
            loader: 'css-loader',
            options: {
              modules: {
                localIdentName: '[name]__[local]__[hash:base64:5]',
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
        use: ['style-loader', 'css-loader'],
      },
      {
        test: /\.s[ac]ss$/i,
        exclude: /\.module\.s[ac]ss$/i,
        use: ['style-loader', 'css-loader', 'sass-loader'],
      },
      {
        test: /\.less$/i,
        exclude: /\.module\.less$/i,
        use: ['style-loader', 'css-loader', 'less-loader'],
      },
    ],
  },
  // 关闭 webpack 编译统计日志
  stats: 'minimal',
  // 关闭 webpack-dev-server 基础设施日志
  infrastructureLogging: {
    level: 'warn',
  },
  devServer: {
    host: '0.0.0.0',
    port: 8080,
    liveReload: false,
    hot: true,
    historyApiFallback: true,
    compress: true,
    open: false,
    // 浏览器端日志控制
    client: {
      overlay: false, // 浏览器端 console 的错误提示
      logging: 'info', // 浏览器端 console 的 ws 日志
    },
    // devMiddleware 的日志
    devMiddleware: {
      stats: 'minimal',
    },
    // // 开启退出信号
    // setupExitSignals: true,

    // 自定义 devServer 启动日志输出
    onListening(server) {
      const port = server.options.port;
      const local = `http://localhost:${port}/`;
      const ip = getNetworkIPv4();
      const network = ip ? `http://${ip}:${port}/` : 'Unavailable';
      const readyMs = Date.now() - bootTime;

      console.log(`\n  webpack v${webpack.version} ready in ${readyMs} ms\n`);
      console.log(`  ➜  Local:   ${local}`);
      console.log(`  ➜  Network: ${network}\n`);
    },
  },
});
