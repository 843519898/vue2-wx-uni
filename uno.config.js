import { defineConfig } from '@unocss/webpack'
import transformerApplet from '@unocss-applet/transformer-applet'
import presetCx from 'unocss-preset-cx'
const cdnRegex = /~?@cdn\?(\w)(\w)(\w+)/g
const baseUrl = 'https://cdn-static.chanmama.com/sub-module/static-file'

export default defineConfig({
  theme: {
    colors: {
      primary: '#FF5628' //class="bg-primary"
    }
  },
  presets: [
    presetCx({
      legacySupport: true,
      uni: {
        enable: true,
        H5Option: {
          isH5: process.env.UNI_PLATFORM === 'h5',
          transformUniH5PX: {
            baseFontSize: 18.75,
            screenWidth: 375
          }
        }
      }
    })
  ],
  transformers: [transformerApplet()],
  postprocess: [
    (util) => {
      try {
        if (util.entries.length > 0 && Array.isArray(util.entries[0])) {
          const rule = util.entries[0][1]
          if (cdnRegex.test(rule)) {
            util.entries[0][1] = rule.replace(cdnRegex, `${baseUrl}/$1/$2/$3`)
          }
        }
      } catch (e) {
        console.log(e)
      }
    }
  ]
})
