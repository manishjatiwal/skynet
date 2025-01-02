const nodeExternals = require('webpack-node-externals')
const path = require('path')
const TsconfigPathsPlugin = require('tsconfig-paths-webpack-plugin')
const webpack = require('webpack')

module.exports = {
    entry: path.resolve(__dirname, '..', 'src/server/index.ts'),
    externals: [nodeExternals()],
    mode: 'production',
    module: {
        rules: [
            {
                exclude: /node_modules/,
                test: /\.[tj]sx?$/,
                use: { loader: 'ts-loader' }
            },
            {
                test: /\.css$/i,
                use: 'null-loader'
            }
        ]
    },
    output: {
        clean: true,
        filename: 'index.js',
        path: path.resolve(__dirname, '..', 'dist/server')
    },
    plugins: [
        new webpack.optimize.LimitChunkCountPlugin({
            maxChunks: 1
        }),
        new webpack.DefinePlugin({
            __CLIENT__: false,
            __SERVER__: true
        })
    ],
    resolve: {
        extensions: ['.js', '.jsx', '.ts', '.tsx'],
        plugins: [new TsconfigPathsPlugin({})]
    },
    target: 'node'
}
