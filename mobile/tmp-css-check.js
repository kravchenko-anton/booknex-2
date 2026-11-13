const { cssToReactNativeRuntime } = require('react-native-css-interop/dist/css-to-rn')
const util = require('util')

const css = `
.justify-center { justify-content: center; }
.items-center { align-items: center; }
.flex-row { flex-direction: row; }
.flex-1 { flex: 1 1 0%; }
.w-full { width: 100%; }
.absolute { position: absolute; }
.z-50 { z-index: 50; }
.bg-foreground { background-color: #18191b; }
.rounded-lg { border-radius: 8px; }
.py-2 { padding-top: 8px; padding-bottom: 8px; }
.mb-4 { margin-bottom: 16px; }
.mt-20p { margin-top: 20%; }
`

const result = cssToReactNativeRuntime(css)
console.log(util.inspect(result, { depth: 10, colors: false }))
console.log('lightningcss', require('lightningcss/package.json').version)
