const fs = require('fs');
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

class EmitPublicFilesPlugin {
  apply(compiler) {
    const pluginName = 'EmitPublicFilesPlugin';
    const { RawSource } = compiler.webpack.sources;

    compiler.hooks.thisCompilation.tap(pluginName, (compilation) => {
      compilation.hooks.processAssets.tap(
        {
          name: pluginName,
          stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL,
        },
        () => {
          ['favicon.ico', 'robots.txt'].forEach((file) => {
            const abs = path.join(__dirname, 'public', file);
            compilation.emitAsset(file, new RawSource(fs.readFileSync(abs)));
          });
        }
      );
    });
  }
}

module.exports = (env, argv) => {
  const isProd = argv.mode === 'production';

  return {
    mode: isProd ? 'production' : 'development',
    entry: './src/index.js',
    output: {
      filename: 'bundle.js',
      path: path.resolve(__dirname, 'dist'),
      publicPath: '/',
      clean: true,
    },
    devtool: isProd ? false : 'eval-cheap-module-source-map',
    devServer: {
      port: 3000,
      hot: false,
      liveReload: true,
      historyApiFallback: true,
      static: path.join(__dirname, 'public'),
    },
    module: {
      rules: [
        {
          test: /\.js$/,
          exclude: /node_modules/,
          use: 'babel-loader',
        },
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader'],
        },
      ],
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: './public/index.html',
        inject: 'body',
        filename: 'index.html',
      }),
      new EmitPublicFilesPlugin(),
    ],
  };
};
