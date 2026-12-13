// Shared rules for webpack.config.js, webpack.dev.config.js and webpack.prod.config.js
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

const sassLoader = {
    loader: 'sass-loader', // compiles Sass to CSS
    // resolve imports like "./node_modules/susy/..." from the project root
    options: { sassOptions: { loadPaths: [__dirname] } }
};

module.exports = (extractCss, production = false) => [
    {
        test: /\.jsx?$/,
        use: {
            loader: 'babel-loader',
            options: {
                presets: [
                    '@babel/preset-env',
                    ['@babel/preset-react', { runtime: 'automatic', development: !production }]
                ]
            }
        },
        exclude: /node_modules/
    },
    {
        test: /\.scss$/,
        use: [
            extractCss ? MiniCssExtractPlugin.loader : 'style-loader',
            'css-loader', // translates CSS into CommonJS
            sassLoader
        ]
    },
    {
        test: /\.woff($|\?)|\.woff2($|\?)|\.ttf($|\?)|\.eot($|\?)|\.svg($|\?)/,
        type: 'asset/inline'
    }
];
