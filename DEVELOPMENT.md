# 开发与部署

本文面向网站维护者，包含本地运行、内容维护与 GitHub Pages 部署说明。手册介绍和投稿方式见 [README](README.md)。

## 本地查看

需要 Node.js 24 和 npm。

```sh
npm ci
npm run docs:dev
```

浏览器打开终端给出的 `/hust-cs-feiyue-2025/` 地址。开发服务器仅监听本机。

生产构建与预览：

```sh
npm run docs:build
npm run check
npm run docs:preview -- --port 4173
```

打开 `http://127.0.0.1:4173/hust-cs-feiyue-2025/`。预览只服务构建后的静态站点；不要用整个项目目录启动文件服务器，因为其中包含私有原始 CSV。

## 内容与数据

**案例唯一来源是 `docs/applicants/*.md`。** 直接修改对应页面即可。生成脚本只读 Markdown，把表格、卡片和搜索需要的索引写入 `data/cases-view.json`（自动生成且被 Git 忽略），不再读取 JSON 生成或覆盖页面。

`npm run docs:dev` 支持保存 Markdown 后自动更新详情与案例索引。本地静态预览 `docs:preview` 则需要先重新运行 `npm run docs:build`，新增路由后重启预览服务。

CSV 导入脚本仅供一次性补充**尚不存在**的页面，已有文件一律跳过。正常编辑、构建和部署不需要原始 CSV。仅省略问卷专门的姓名、学号和表单账号字段，选填联系方式原样展示；正文与补充里的姓名和联系方式原文保留。`.local` 中是本地备份与历史资料，不上传。

## 部署到 GitHub Pages

目标仓库：<https://github.com/newuseres/hust-cs-feiyue-2025>。

1. 只将公开源码、数据、文档和锁文件提交到仓库的 `main` 分支。`.gitignore` 已排除原始 CSV、旧资料目录、`.local`、依赖与构建目录。
2. 在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
3. 推送后工作流自动构建并部署；也可以在 Actions 手动运行。PR 只构建和检查，合并到 `main` 才发布。
4. 部署完成后查看 <https://newuseres.github.io/hust-cs-feiyue-2025/>。

VitePress 已设置 `base: '/hust-cs-feiyue-2025/'`。若以后更改仓库名，需要同步修改配置及文档中的网址。站点通过 GitHub Pages 发布，无需购买域名或建立后端服务。

部署状态可在仓库 Actions 中查看。

## 依赖说明

使用 VitePress 稳定版 1.6.4。其默认 Vite 5 依赖存在已知开发服务器问题，本项目通过 npm `overrides` 锁定 Vite 6.4.6；Vue 插件支持 Vite 6，需保留锁文件并运行构建检查。预览使用生产静态产物。

## 来源与使用

历史手册：<https://hustcsrun.gitbook.io/23fall/>。本版仅包含 2025 届案例。

个人投稿与第三方资料的使用范围分别处理。仓库公开不等同于个人叙述获得了任意转载许可。

## 直接添加 Markdown 内容

新增文章只需放入对应目录，写上 `# 标题` 与正文：

| 内容 | 路径 |
| --- | --- |
| 2025 案例 | `docs/applicants/2025-021.md`（使用未占用的文件名） |
| 申请指南 | `docs/guide/文章名.md` |
| 关于手册 | `docs/about/文章名.md` |

侧栏在启动／构建时自动扫描 Markdown，最多支持一层子目录。每个子目录必须有 `index.md`：它的 frontmatter `title`（优先）或 `# 一级标题` 用作分组名称，点击分组名称打开该首页；首页不会在组内重复列出。目录和文件名可以加 `01-`、`02-` 等数字前缀控制排序，不影响页面标题。缺少首页或目录嵌套超过一层时，启动／构建会报错并提示路径。

例如，`docs/guide/01-basics/index.md` 中写 `# 基本问题`，侧栏分组就显示“基本问题”，组内列出同目录下其他 Markdown 页面。修改标题或新增文件后重新运行 `npm run docs:dev`；推送后 Actions 也会自动生成、构建。无需修改导航配置。

新增案例推荐复制 `templates/case.md`，用 `## 原始字段名` 填写内容。构建时自动进入表格、卡片、侧栏和搜索，无需修改 JSON；所有已有与新增案例都直接读取 Markdown，不会被覆盖。`data/cases-view.json` 只是派生索引，不手工编辑。

2023 版原文位于 `docs/guide/2023/basics/` 与 `docs/guide/2023/writing/`，来源与 MIT 许可文本见 `docs/public/licenses/2023-MIT.txt`。只导入知识章节，没有导入旧案例。
