import { defineConfig } from "vitepress"
import { copyFileSync, cpSync } from "node:fs"
import { createRequire } from "node:module"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { catalog, componentLabel, sections } from "../catalog"
import { generateComponentPages } from "./generate"
import { isExampleInput, prepareExampleVariants } from "./example-variants"

prepareExampleVariants()
generateComponentPages()
// VitePress combines the document theme into a single entry stylesheet. Keep
// the optional skins in public so a preset selection can load them separately.
const themeSheet = createRequire(import.meta.url).resolve("@icecreamqaq/shadcn/themes.css")
const publicDir = fileURLToPath(new URL("../public/", import.meta.url))
copyFileSync(themeSheet, join(publicDir, "component-presets.css"))
cpSync(join(dirname(themeSheet), "theme-fonts"), join(publicDir, "theme-fonts"), { recursive: true })

const github = "https://github.com/IceCream-QAQ/Shadcn"
const sourceRef = process.env.GITHUB_SHA || "deploy/wiki"
const guide = { text: "使用指南", items: [
  { text: "快速开始", link: "/guide/getting-started" },
  { text: "样式与主题", link: "/guide/theming" },
  { text: "导入与类型", link: "/guide/imports" },
  { text: "语言与地区", link: "/guide/localization" },
  { text: "状态与渲染", link: "/guide/component-api" },
] }

export default defineConfig({
  lang: "zh-CN", title: "@icecreamqaq/shadcn",
  description: "Vue 组件库中文文档、交互示例与 TypeScript API 参考。",
  head: [["link", { rel: "icon", href: "/favicon.ico" }]],
  transformHead: () => [["script", {}, "if(document.documentElement.classList.contains('dark'))document.documentElement.classList.add('sv-dark')"]],
  transformPageData({ filePath, frontmatter }) {
    if (!filePath || frontmatter.layout === false) return
    // Component markdown is generated locally. Its tracked source lives in the component group.
    const slug = /^components\/([^/]+)\.md$/.exec(filePath)?.[1]
    frontmatter.githubSource = slug && slug !== "index"
      ? `${github}/tree/${sourceRef}/src/components/${slug}`
      : `${github}/blob/${sourceRef}/docs/${filePath}`
  },
  markdown: { theme: { light: "github-light", dark: "github-dark" } },
  vite: {
    plugins: [{
      name: "doc-example-variants",
      handleHotUpdate({ file }) {
        if (isExampleInput(file)) prepareExampleVariants()
      },
    }],
  },
  themeConfig: {
    nav: [
      { text: "组件", link: "/components/", activeMatch: "^/components/" },
      { text: "指南", link: "/guide/getting-started", activeMatch: "^/guide/(?!theming)" },
      { text: "主题", link: "/guide/theming" },
      { text: "GitHub", link: github },
    ],
    editLink: { pattern: ({ frontmatter }) => frontmatter.githubSource, text: "在 GitHub 查看源码" },
    sidebar: {
      "/guide/": [guide],
      "/": sections.map(section => ({
        text: `${section.title}<span class="side-count">${section.slugs.length}</span>`,
        items: section.slugs.map(slug => ({ text: `<span class="side-name">${catalog[slug].title}</span> <span class="side-label">${componentLabel(catalog[slug])}</span>`, link: "/components/" + slug })),
      })),
    },
    outline: { level: 2, label: "本页内容" },
    docFooter: { prev: "上一页", next: "下一页" },
    sidebarMenuLabel: "文档导航", returnToTopLabel: "返回顶部", skipToContentLabel: "跳至正文",
    darkModeSwitchLabel: "外观", darkModeSwitchTitle: "切换外观",
    lightModeSwitchTitle: "切换到浅色模式",
    notFound: { title: "找不到此文档", quote: "可以在组件目录按名称查找。", linkText: "返回首页", linkLabel: "返回文档首页" },
    search: { provider: "local", options: {
      translations: {
        button: { buttonText: "搜索文档", buttonAriaLabel: "搜索文档" },
        modal: { displayDetails: "显示详细结果", resetButtonTitle: "清空搜索", backButtonTitle: "返回", noResultsText: "没有找到结果",
          footer: { selectText: "打开", navigateText: "切换结果", closeText: "关闭" } },
      },
      miniSearch: { options: {
        tokenize: (text: string) => Array.from(new Intl.Segmenter("zh-CN", { granularity: "word" }).segment(text))
          .filter(word => word.isWordLike).map(word => word.segment),
      } },
    } },
  },
})
