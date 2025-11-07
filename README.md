## Rspack `loadContext.importModule` return empty object but not string Repo

Use `loaderContext.importModule()` to import the assets like `.png`:

```js
const path = require('node:path')

const loader = function loader(source) {
    const content = await this.importModule(
      'src/aaa.png',
      {
        publicPath: '/',
      }
    )
    console.log('content: ', content)
    return source
}
module.exports = loader;
```

`@rspack/core@1.6.0` will log `{}`, `@rspack/core@1.5.8` will log `<hash>.png`. I expect to get `<hash>.png`.


