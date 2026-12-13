const {resolve} = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const rules = require('./webpack.common');

module.exports = {
    // production mode sets NODE_ENV=production and minifies with terser
    mode: 'production',
    context: resolve(__dirname, 'src'),
    entry: [
        './scripts/main.js'
        // the entry point of our app
    ],
    output: {
        filename: 'js/main.js',
        path: resolve(__dirname, 'dist'),
        publicPath: './'
    },
    devtool: false,
    module: {
        rules: rules(true, true)
    },
    plugins: [
        new HtmlWebpackPlugin ({
            inject: true,
            template: '../index.html'
        }),
        new MiniCssExtractPlugin({filename: 'css/styles.css'})
    ],
};
