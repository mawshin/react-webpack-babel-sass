const {resolve} = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const rules = require('./webpack.common');

module.exports = {
    mode: 'development',
    context: resolve(__dirname, 'src'),
    entry: [
        './scripts/main.js'
        // the entry point of our app
    ],
    output: {
        filename: 'main.js',
    },
    devServer: {
        historyApiFallback: true,
        port: 8080,
        hot: true
    },
    devtool: 'source-map',
    module: {
        rules: rules(true)
    },
    plugins: [
        new HtmlWebpackPlugin ({
            inject: true,
            template: '../index.html'
        }),
        new MiniCssExtractPlugin({filename: 'styles.css'})
    ],
};
