const path = require('path'); //подключаем пакет с абсолютными и относительными путями
const HtmlWebpackPlugin = require('html-webpack-plugin');//подключаем плагин html-webpack-plugin
const MiniCSSExtractPlugin = require('mini-css-extract-plugin'); //подключаем плагин mini-css-extract-plugin


module.exports = {
    output: {
        path: path.resolve (__dirname, 'dist'),
        filename: 'app.bundle.js'
    },
    module: {
        rules: [// правила настроек webpack 
            {
            test: /\.css$/, // указваем, какие типы файлов обрабатывать
            use: [
                MiniCSSExtractPlugin.loader, // указываем, какой загрузчик использовать
                'css-loader'
            ], 
            },        
        ],
    },
    plugins: [
        new HtmlWebpackPlugin(),

        new MiniCSSExtractPlugin()
    ]
}