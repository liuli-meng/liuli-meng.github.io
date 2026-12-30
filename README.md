# 琉璃的个人主页（GitHub Pages）

线上地址：<https://liuli-meng.github.io/>

纯手写 HTML/CSS/JS，无框架、无构建步骤。布局与配色灵感来自
[bchiang7/v4](https://github.com/bchiang7/v4)（深海军蓝底 + 荧光青绿点缀，页脚已保留署名）。

## 文件结构

- `index.html`：首页（首屏 + GitHub 统计 + 精选项目 + 关于我/今年足迹 + 博客摘要 + 联系）
- `blog.html`：全部文章列表（支持按标签筛选）
- `post.html?slug=文章slug`：文章阅读页（目录侧栏、上下篇、代码复制、giscus 评论）
- `404.html`：找不到页面时的回退页
- `css/style.css`：全站样式（三个 HTML 引用都带 `?v=20261230` 版本号防缓存，大改后可顺手改新日期）
- `js/main.js`：首页配置、项目/统计数据拉取与兜底、打字机、滚动动画
- `js/posts.js`：博客文章数据（新增文章就加在这里）
- `js/blog.js`：文章列表/详情渲染、标签筛选、giscus 评论、全站导航交互
- `tools/make_og_image.py`：重新生成社交分享卡片 `og-image.png`（依赖 Pillow）

## 改个人信息 / 精选项目

打开 `js/main.js` 顶部的 `CONFIG`：

```js
const CONFIG = {
  githubUser: 'liuli-meng',
  roles: ['工业机器人技术在读', '补天 SRC 漏洞挖掘', '开源小工具作者', 'AI 编程实践者'],
  github: 'https://github.com/liuli-meng',
  email: 'lcyxzl@gmail.com',            // 侧栏和底部按钮的链接与文字都会自动同步
  maxRepos: 6,                          // 首页卡片数量
  hideRepos: ['liuli-meng.github.io'],  // 主页仓库不作为项目卡片展示
  featuredRepos: [                      // 按顺序置顶，没列进来的按最近推送时间排后面
    'FluidSIM-P-zh_CN', 'agl-context-pro', 'ruanzhu-code-docx',
    'kpl-manager', 'FileOrganizer', 'doudizhu-ai'
  ]
};
```

- 想给项目换中文展示简介：改 `js/main.js` 里的 `DESC_MAP`（在线拉到 GitHub 数据也会优先用这里的中文简介）。
- 项目有在线 demo（GitHub 仓库 Homepage 字段）时卡片自动出现「演示 ↗」。
- 页面打开先用本地 `REPO_FALLBACK` / `STATS_FALLBACK` 秒开渲染，GitHub API 拉取成功后再刷新；接口请求带 8 秒超时，贡献热力图接口慢不会卡住项目列表。隔几个月推了新仓库可以顺手刷新一下这两个兜底数组。

## 写博客文章

在 `js/posts.js` 的数组开头复制一段改：

- `slug`：网址名（英文短横线命名，不重复），文章地址为 `post.html?slug=你的slug`
- `title` / `date`（`YYYY-MM-DD`）/ `tags` / `excerpt`
- `content`：HTML 片段，支持 `h2 / h3 / p / ul / li / code / pre / blockquote / a`

同时更新静态文件：

1. `rss.xml`：照格式加一个 `<item>`（`guid` 和 `link` 里的 slug 保持一致）
2. `sitemap.xml`：加一条 `<url>`，顺手更新首页和 `blog.html` 的 `lastmod`

评论区说明：使用 `giscus`，`data-mapping="specific"`，每篇文章用 `post/<slug>` 作为 `data-term`，
因此不同文章有独立评论区（不会都串到 `/post.html` 同一个讨论串）。首次启用需要在
<https://github.com/apps/giscus> 给本仓库安装 App；不想要评论把 `js/blog.js` 里 `COMMENTS.enabled` 改为 `false`。

## 本地预览与上线

建议起一个本地 HTTP 服务预览（比双击 `file://` 更接近线上行为）：

```bash
python -m http.server 8000
# 浏览器打开 http://localhost:8000
```

推送部署（`main` 分支即 GitHub Pages 源，推送后约 1 分钟生效）：

```bash
git add -A
git commit -m "优化主页内容与排版：精选项目、两栏关于我、独立评论区"
git push origin main
```
