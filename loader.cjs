const path = require('node:path')


const loader = /**@type {import('@rspack/core').LoaderDefinitionFunction} */ async function loader(source) {

    const content = await this.importModule(
      path.join(__dirname, 'src/aaa.png'),
      {
        publicPath: '/',
      }
    )

    // @rspack/core >= 1.6.0 will log `{}`

    // but @rspack/core == 1.5.8 will log `/e23cf2faf22b7c39.png`

    console.log('content===>', content)
    return source
}

module.exports = loader
