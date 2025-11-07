import { rspack } from '@rspack/core'

const compiler = rspack({
    entry: './src/index.js',
    mode: 'development',
    module: {
        rules: [
            {
                test: /\.js$/,
                loader: './loader.cjs'
            },
            {
                test: /\.png$/,
                type: 'asset',
            },
        ]
    }
})

const watching = compiler.watch({}, (err, stats) => {
  console.log(err)
  console.log(stats.hasErrors())
  console.log(stats.compilation.errors)
})