const Resolve = require('path').resolve
const TsconfigPathsPlugin = require('tsconfig-paths-webpack-plugin')
const WebpackManifestPlugin = require('webpack-manifest-plugin').WebpackManifestPlugin
const webpack = require('webpack')
const MiniCssExtractPlugin = require('mini-css-extract-plugin')
const createRoutes = require('./create-routes')

createRoutes()

module.exports = {
    entry: Resolve(__dirname, '..', 'src/client/index.tsx'),
    mode: 'production',
    module: {
        rules: [
            {
                exclude: /node_modules/,
                test: /\.[tj]sx?$/,
                use: 'ts-loader'
            },
            {
                test: /\.css$/i,
                use: [
                    {
                        loader: MiniCssExtractPlugin.loader,
                        options: { publicPath: '/' }
                    },
                    'css-loader'
                ]
            }
        ]
    },
    optimization: {
        splitChunks: {
            cacheGroups: {
                vendors: false,
                default: false,
                external: {
                    chunks: 'all',
                    name: 'external',
                    test: /[\\/]node_modules[\\/]/
                }
            }
        }
    },
    output: {
        chunkFilename: 'js/[name]-[chunkhash].js',
        clean: true,
        filename: 'js/[name]-[chunkhash].js',
        path: Resolve(__dirname, '..', 'dist/client'),
        publicPath: '/'
    },
    plugins: [
        new MiniCssExtractPlugin({
            filename: 'css/[name]-[chunkhash].css',
            chunkFilename: 'css/[name]-[chunkhash].css'
        }),

        new WebpackManifestPlugin({
            fileName: Resolve(__dirname, '..', 'src/server/manifest.json'),
            prettyPrint: true,
            publicPath: '/'
        }),
        new webpack.DefinePlugin({
            __CLIENT__: true,
            __SERVER__: false
        })
    ],
    resolve: {
        extensions: ['.js', '.jsx', '.ts', '.tsx'],
        plugins: [new TsconfigPathsPlugin({})]
    }
}
