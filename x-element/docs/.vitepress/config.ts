import { defineConfig } from 'vitepress'
import { fileURLToPath, URL } from 'node:url'
import vueJsx from '@vitejs/plugin-vue-jsx'
import VueMacros from 'unplugin-vue-macros'
import { containerPreview, componentPreview } from '@vitepress-demo-preview/plugin'
// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "X Element",
  description: "基于Vue3.3 + TS4的组件库 ",
  head:[
    /**
     * 这里用到了公用目录 public ： 资源路径可以直接用绝对路径 /xxx
     * 渲染效果 ：<link rel="icon" href="/abc.png">
     */
    ['link',{rel:'icon',href:'http://saner.xyz/images/favicon-16.png'}], 
  ],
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
        text: '组件列表',
        items: [
          {text: 'Button 按钮', link: '/components/button' },
          {text: 'Collapse 折叠面板', link: '/components/collapse' },
          {text: 'Tooltip 文字提示', link: '/components/tooltip' },
          {text: 'Dropdown 下拉菜单', link: '/components/dropdown' },
          {text: 'Message 消息', link: '/components/message' },
          {text: 'Input 文字输入', link: '/components/input' },
          {text: 'Switch 开关', link: '/components/switch' },
          {text: 'Select 选择器', link: '/components/select' },
          {text: 'Form 表单', link: '/components/form' },
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/lazyman123' }
    ]
  }
})
