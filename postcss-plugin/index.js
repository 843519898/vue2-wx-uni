const cdnRegex = /~?@cdn\?(\w)(\w)(\w+)/g

module.exports = (opts = {}) => {
  const { baseUrl } = opts
  if (!baseUrl) {
    console.error('BaseUrl is missing, CDNPlugin will not work')
    // eslint-disable-next-line no-throw-literal
    throw 'BaseUrl is missing, CDNPlugin will not work'
  }
  const isDebug = opts.debug
  return {
    postcssPlugin: 'postcss-cdn',
    Once(root) {
      root.walkDecls((decl) => {
        if (/url\(['"]?.*?['"]?\)/.test(decl.value)) {
          if (isDebug) {
            console.log(`\x1B[33mmatched url Declaration: ${decl}\x1B[0m`)
          }
          const replaced = decl.value.replace(cdnRegex, `${baseUrl}/$1/$2/$3`)

          if (replaced) {
            if (isDebug && cdnRegex.test(decl.value)) {
              console.log(`original value:${decl.value}`)
              console.log(`\x1B[32mreplaced @cdn value:${replaced}\x1B[0m`)
            }
            decl.value = replaced
          }
        }
      })
    }
  }
}
module.exports.postcss = true

// module.exports = postcss.plugin('postcss-cdn', function (opt = {}) {
//   const { baseUrl } = opt
//   if (!baseUrl) {
//     console.error('BaseUrl is missing, CDNPlugin will not work')
//     throw 'BaseUrl is missing, CDNPlugin will not work'
//   }
//
//   return function (root) {
//     root.walkDecls(function (decl) {
//       if (/url\(['"]?.*?['"]?\)/.test(decl.value)) {
//         decl.value = decl.value.replace(/~@cdn.+["]/, function (...args) {
//           const fileId = args[0].slice(0, args[0].length - 1).split('?').slice(-1)[0]
//           const a = fileId.substr(0, 1)
//           const b = fileId.substr(1, 1)
//           const c = fileId.substr(2, 10)
//           const transformedSource = `${baseUrl}/${a}/${b}/${c}\"`
//           return transformedSource
//         })
//       }
//     })
//   }
// })
