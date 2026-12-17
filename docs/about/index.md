# 关于

## 飞跃手册项目

这是华中科技大学 2025 届计算机方向飞跃手册，由学生自发整理，面向正在了解与准备留学申请的同学。本项目为华中科技大学院系支持，学生自发组织的公益项目之一,但里面内容不代表华中科技大学及各部门的官方观点。禁止一切商业利用，转载请联系华中科技大学计算机科学与技术学院。

在此感谢所有参与调查和在其中帮助的所有同学。

项目仓库：[newuseres/hust-cs-feiyue-2025](https://github.com/newuseres/hust-cs-feiyue-2025)。网站采用 VitePress 构建，并通过 GitHub Pages 免费发布。

- 本届案例来自《华中科技大学2025届计算机方向飞跃手册案例收集》问卷，感谢参与其中的所有同学。
- 内容组织与阅读路径主要参考[华科计算机类飞跃手册 23Fall](https://hustcsrun.gitbook.io/23fall/)。感谢旧版维护者、作者和投稿者。

更多院校飞跃手册与申请资源见[友情链接](/about/friendlinks)。

编委: 罗劲豪 吴佳黎

## 如何贡献

欢迎补充 2025 届或其它案例、完善指南或纠正文字和链接。以下说明适用于 GitHub PR 投稿与本地 Markdown 编辑。暂时继续保留[google forms](https://docs.google.com/forms/d/e/1FAIpQLSdg4PgseIs6PBWHfyR5j2lyJjuZC31PnWPIL-WpFILRecUkOA/viewform?usp=dialog) 表格用于补充填写, 我们会在第一时间添加上最新案例

### 新增案例

1. 打开[原始字段投稿模板](https://github.com/newuseres/hust-cs-feiyue-2025/blob/main/templates/case.md)，保留字段名称，按原样填写。
2. 在[GitHub 项目仓库](https://github.com/newuseres/hust-cs-feiyue-2025) Fork 仓库，并添加你的案例内容。
3. 在 `docs/applicants/` 新增一个 `.md` 文件，例如 `2025-021.md`，粘贴模板并填写原始字段。文件名应唯一，不使用姓名或学号。
4. 提交 PR。构建时新页面会自动进入左侧个人案例、表格／卡片列表与搜索。无需修改配置或 JSON。

使用 `# 标题` 设置页面标题，使用模板中的 `## 原始字段名` 填写内容。也可以直接写普通 Markdown 文章：页面和侧栏同样可用；列表只能展示能匹配到原始字段的内容，其余留在详情页。

所有案例均以 `docs/applicants/` 中的 `.md` 为唯一内容来源。构建脚本只读取页面生成列表索引，绝不写入或覆盖 Markdown。

**联系方式自愿填写，填写后在案例中展示。正文或“其余补充”中主动填写的姓名、邮箱、QQ 等按原文保留，不进行自动删改。** 

### 修改现有案例

如果你是案例所有人，找到案例编号，直接编辑 `docs/applicants/对应编号.md`，再提交 PR。

普通文字勘误可以[提交 Issue](https://github.com/newuseres/hust-cs-feiyue-2025/issues/new)，说明页面、原文与建议修改。请不要在公开 Issue 中提交身份核实资料。

### 在其他栏目新增文章

- 申请指南：`docs/guide/你的文章.md`
- 关于与贡献：`docs/about/你的文章.md`

文件写上 `# 文章标题` 与正文即可，构建时自动加入对应侧栏。支持子目录，子目录自动形成展开的分组。
