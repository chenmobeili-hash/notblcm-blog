---
title: 欢迎来到 Notblcm Blog
published: 1970-01-01
description: 基于 Astro + Fuwari 搭建在 Cloudflare Pages 上的个人博客第一篇文章。
tags: [建站, Astro, Cloudflare]
category: 折腾记录
draft: false
---

这是 **Notblcm Blog**（`blog.notblcm.com`）的第一篇文章。

## 为什么选 Astro + Cloudflare Pages

- **零服务器维护**：纯静态构建，直接托管在 Cloudflare 全球边缘节点，免费且自带 HTTPS。
- **写起来顺手**：文章就是 `src/content/posts/` 下的 Markdown 文件，支持代码高亮、LaTeX 数学公式、目录与全站搜索。
- **颜值在线**：基于 Fuwari 模板，自带暗色模式与主题色调色盘。

## 以后怎么发新文章

在 `src/content/posts/` 下新建一个 `.md` 文件，写好顶部的 Frontmatter：

```markdown
---
title: 文章标题
published: 1970-01-01
description: 一句话简介
tags: [标签1, 标签2]
category: 分类名
draft: false
---

正文内容写在这里……
```

保存后提交推送，Cloudflare Pages 就会在几十秒内自动构建上线。
