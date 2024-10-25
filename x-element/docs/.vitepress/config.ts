import { defineConfig } from 'vitepress'
import { fileURLToPath, URL } from 'node:url'
import vueJsx from '@vitejs/plugin-vue-jsx'
import VueMacros from 'unplugin-vue-macros'
import { containerPreview, componentPreview } from '@vitepress-demo-preview/plugin'
// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "X Element",
  description: "基于Vue3.3 + TS4的组件库 ",
  vite: {
    plugins: [
      VueMacros.vite({
        setupComponent: false,
        setupSFC: false,
        plugins: {
          vueJsx: vueJsx(),
        },
      }),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('../../src', import.meta.url))
      }
    }
  },
  markdown: {
    config(md) {
      md.use(containerPreview)
      md.use(componentPreview)
    }
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '开始使用', link: '/home-element' },
      { text: '组件', link: '/components/button' },
    ],

    sidebar: [
      {
        text: 'Basic',
        items: [
          {text: 'Button', link: '/components/button' },
          {text: 'Input', link: '/components/input' },
          {text: 'Switch', link: '/components/switch' },
          {text: 'Select', link: '/components/select' },
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/lazyman123' }
    ]
  }
})
