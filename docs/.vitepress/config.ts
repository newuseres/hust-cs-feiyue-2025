import { defineConfig } from 'vitepress'
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'

const docsRoot = path.resolve(process.cwd(), 'docs')
function pages(directory: string): any[] {
  return readdirSync(path.join(docsRoot, directory), { withFileTypes: true }).sort((a,b) => a.name.localeCompare(b.name)).flatMap(entry => {
    const relative = `${directory}/${entry.name}`
    if (entry.isDirectory()) return [{ text: entry.name === 'basics' ? '基本问题' : entry.name === 'writing' ? '文书撰写' : entry.name === '2023' ? '2023 版原文' : entry.name, collapsed: false, items: pages(relative) }]
    if (!entry.name.endsWith('.md')) return []
    const content = readFileSync(path.join(docsRoot, relative), 'utf8')
    const title = content.match(/^title:\s*(.+)$/m)?.[1]?.replace(/^["']|["']$/g, '') || content.match(/^# (.+)$/m)?.[1] || entry.name.slice(0,-3)
    return [{ text: title, link: '/' + relative.replace(/index\.md$/, '').replace(/\.md$/, '') }]
  })
}

export default defineConfig({
  vite: {
    plugins: [{
      name: 'markdown-case-index',
      configureServer(server) {
        let timer: ReturnType<typeof setTimeout>
        const update = (file: string) => {
          if (!file.replaceAll('\\', '/').includes('/docs/applicants/') || !file.endsWith('.md')) return
          clearTimeout(timer)
          timer = setTimeout(() => {
            try { execFileSync(process.execPath, ['scripts/generate-cases.mjs'], { cwd: process.cwd() }) }
            catch (error) { server.config.logger.error(String(error)) }
          }, 120)
        }
        server.watcher.on('change', update).on('add', update).on('unlink', update)
        server.httpServer?.once('close', () => { clearTimeout(timer); server.watcher.off('change', update).off('add', update).off('unlink', update) })
      }
    }]
  },
  lang: 'zh-CN',
  title: '华科 2025 计算机飞跃手册',
  description: '华中科技大学 2025 届计算机方向飞跃手册：申请指南与原始案例。',
  base: '/hust-cs-feiyue-2025/',
  cleanUrls: false,
  vue: { template: { compilerOptions: { whitespace: 'preserve' } } },
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/hust-cs-feiyue-2025/favicon.svg' }]],
  themeConfig: {
    logo: '/favicon.svg',
    siteTitle: '华科计算机 · 飞跃手册',
    nav: [
      { text: '申请指南', link: '/guide/' },
      { text: '2025 案例', link: '/applicants/' },
      { text: '关于', link: '/about/' },
      { text: '2023 版 ↗', link: 'https://hustcsrun.gitbook.io/23fall/' }
    ],
    sidebar: {
      '/guide/': [{ text: '申请指南', items: pages('guide') }],
      '/applicants/': [
        { text: '2025 届申请案例', items: [{ text: '浏览全部案例', link: '/applicants/' }] },
        { text: '个人案例', collapsed: false, items: pages('applicants').filter(item => item.link !== '/applicants/') }
      ],
      '/overview/': [{ text: '申请概况与当前情况', items: pages('overview') }],
      '/contribute/': [{ text: '关于与贡献', items: [{ text: '关于', link: '/about/' }, ...pages('contribute')] }],
      '/about/': [{ text: '关于', items: pages('about') }]
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/newuseres/hust-cs-feiyue-2025' }],
    outline: { label: '本页目录', level: [2, 3] },
    docFooter: { prev: '上一篇', next: '下一篇' },
    sidebarMenuLabel: '章节目录',
    returnToTopLabel: '返回顶部',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    search: { provider: 'local', options: { locales: { root: { translations: {
      button: { buttonText: '搜索手册', buttonAriaLabel: '搜索手册' },
      modal: { displayDetails: '显示详情', resetButtonTitle: '清空搜索', backButtonTitle: '返回', noResultsText: '未找到相关内容', footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' } }
    } } } } },
    footer: { message: '喻家山下 · 写给后来的人', copyright: '华中科技大学 2025 届计算机方向飞跃手册 · 学生自发整理' }
  }
})
