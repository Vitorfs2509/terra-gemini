const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = {
  // Ponto de entrada da nossa aplicação
  entry: './src/index.js',

  // Onde o bundle final será gerado
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'js/main.bundle.js',
    clean: true, // Limpa a pasta 'dist' antes de cada build
  },

  // Configuração do servidor de desenvolvimento
  devServer: {
    static: {
      directory: path.join(__dirname, 'public'),
    },
    compress: true,
    port: 8080,
    open: true, // Abre o navegador automaticamente
  },

  // Módulos para processar diferentes tipos de arquivos
  module: {
    rules: [
      // JavaScript
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
        },
      },
      // Shaders (GLSL)
      {
        test: /\.(glsl|vs|fs|vert|frag)$/,
        exclude: /node_modules/,
        use: ['raw-loader'],
      },
    ],
  },

  // Plugins
  plugins: [
    // Gera o HTML e injeta o bundle
    new HtmlWebpackPlugin({
      template: './public/index.html', // Nosso HTML de base
      filename: 'index.html',
    }),
    
    // Copia os assets
    new CopyWebpackPlugin({
      patterns: [
        { from: 'public/assets', to: 'assets' },
        { from: 'public/css', to: 'css' },
      ],
    }),
  ],
};