import { resolve } from 'path'
import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import vue from '@vitejs/plugin-vue'
import Vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'
import Components from 'unplugin-vue-components/vite'

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()],
    publicDir: resolve(__dirname, 'resources'),
    resolve: {
      alias: {
        '@main': resolve(__dirname, './src/main'),
        '@resources': resolve(__dirname, './resources')
      }
    }
  },
  preload: {
    plugins: [externalizeDepsPlugin()]
  },
  renderer: {
    resolve: {
      alias: {
        '@components': resolve(__dirname, './src/renderer/src/components'),
        '@renderer': resolve(__dirname, './src/renderer/src'),
        '@assets': resolve(__dirname, './src/renderer/src/assets')
      }
    },
    plugins: [
      vue({
        template: {
          transformAssetUrls,
          compilerOptions: { hoistStatic: false }
        }
      }),
      Vuetify(),
      Components()
    ]
  }
})
