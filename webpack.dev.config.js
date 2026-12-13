const {resolve} = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const rules = require('./webpack.common');

module.exports = {
    mode: 'development',
    context: resolve(__dirname, 'src'),
    entry: [
        './scripts/main.js'
        // the entry point of our app (webpack-dev-server adds its own hot-reload client)
    ],
    output: {
        filename: 'main.js',
        path: resolve(__dirname, 'dist'),
        publicPath: '/'
    },
    devtool: 'source-map',
    devServer: {
        historyApiFallback: true,
        port: 8080,
        // for routing

        hot: true,
        // enable hot module replacement (styles are injected with style-loader so they hot-reload)

        static: resolve(__dirname)
    },
    module: {
        rules: rules(false)
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: '../index.html'
        })
    ],
};
