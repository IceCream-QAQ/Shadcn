# @icecreamqaq/shadcn

[![npm 版本](https://img.shields.io/npm/v/@icecreamqaq/shadcn?label=npm)](https://www.npmjs.com/package/@icecreamqaq/shadcn) [![构建与测试](https://github.com/IceCream-QAQ/Shadcn/actions/workflows/publish.yml/badge.svg?branch=master)](https://github.com/IceCream-QAQ/Shadcn/actions/workflows/publish.yml) [![Apache 2.0 许可证](https://img.shields.io/badge/license-Apache--2.0-555)](./LICENSE)

基于 shadcn-vue 的 **Vue 3 组件库**，默认采用 Nova 风格。78 组组件覆盖表单、数据表格、导航和消息界面，支持按需导入。npm 包自带 TypeScript 声明和使用 `sv:` 命名空间的预编译样式。

**[浏览组件](https://shadcn.icecreamqaq.com/components/)** · [快速开始](https://shadcn.icecreamqaq.com/guide/getting-started.html) · [主题与配色](https://shadcn.icecreamqaq.com/guide/theming.html)

[![Nova 风格的浅色成员表格和深色通知设置，展示了徽标、开关和按钮式单选。](./.github/assets/nova-preview.png)](https://shadcn.icecreamqaq.com/components/)

## 快速开始

在 Vue 3.5.40 或更高的 Vue 3 项目中安装组件库。

```sh
bun add @icecreamqaq/shadcn
```

在应用入口 `main.ts` 引入一次基础样式。

```ts
import '@icecreamqaq/shadcn/style.css'
```

把下面的示例放入 `App.vue`。点击「编辑通知」即可打开对话框，切换邮件通知后点击「完成」关闭。

```vue
<template>
  <s-dialog title="通知设置" description="选择是否通过邮件接收项目更新。">
    <template #trigger>
      <s-button variant="outline">编辑通知</s-button>
    </template>
    <s-switch v-model="emailEnabled" label="邮件通知" />
    <template #footer="{ close }">
      <s-button @click="close()">完成</s-button>
    </template>
  </s-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SButton, SDialog, SSwitch } from '@icecreamqaq/shadcn'

const emailEnabled = ref(true)
</script>
```

脚本中使用 `SButton` 这样的命名导出，模板中使用 `<s-button>`。也可以从 `@icecreamqaq/shadcn/button` 等子路径导入，或通过 `@icecreamqaq/shadcn/plugin` 全局注册。[导入与全局注册](https://shadcn.icecreamqaq.com/guide/imports.html)

组件默认使用简体中文。把响应式 `locale` 传给插件或 `SConfigProvider`，即可切换内置文案、日期、数字及读屏标签。包内提供 `zhCN` 和 `enUS`。[语言配置](https://shadcn.icecreamqaq.com/guide/localization.html)

从 0.2.0 升级时，将 `InputGroup` 的单行和多行用法分别迁移到 `Input` 和 `Textarea`。`PinInput` 已弃用，PIN 输入可改用带 `mask` 的 `InputOtp`，用字符串保留开头的零。[0.3.0 迁移指南](https://shadcn.icecreamqaq.com/guide/getting-started.html#migrate-0-3)

## 组件示例

在组件页用单选项切换属性取值，点击「源码」即可复制当前示例。侧栏可以切换组合式与选项式 API。

| 用途 | 在线演示 |
| --- | --- |
| 输入与表单 | [输入框前缀](https://shadcn.icecreamqaq.com/components/input.html#prop-input-prefix) · [按钮式多选](https://shadcn.icecreamqaq.com/components/checkbox-group.html#prop-checkbox-group-type) |
| 日期与数据 | [日期范围](https://shadcn.icecreamqaq.com/components/range-calendar.html) · [表格合并行列](https://shadcn.icecreamqaq.com/components/table.html#prop-table-cellSpan) |
| 导航与菜单 | [可折叠侧栏](https://shadcn.icecreamqaq.com/components/sidebar.html#prop-sidebar-collapsible) · [纵向页签](https://shadcn.icecreamqaq.com/components/tabs.html#prop-tabs-orientation) |
| 弹层与反馈 | [长内容对话框](https://shadcn.icecreamqaq.com/components/dialog.html#prop-dialog-scrollable) · [抽屉停靠位置](https://shadcn.icecreamqaq.com/components/drawer.html#prop-drawer-snapPoints) |
| 内容与布局 | [可调整面板](https://shadcn.icecreamqaq.com/components/resizable.html) · [纵向轮播](https://shadcn.icecreamqaq.com/components/carousel.html#prop-carousel-orientation) |
| 消息与交互 | [附件预览](https://shadcn.icecreamqaq.com/components/attachment.html#prop-attachment-previewable) · [跟随新消息滚动](https://shadcn.icecreamqaq.com/components/message-scroller.html#prop-message-scroller-autoScroll) |

Select、Menu、Table 支持数据配置和子组件声明。用 `v-model` 可由父组件管理交互状态，用对应的 `default-*` 属性则只指定初始值。Select 的选项标签可以传文本、Vue 组件、VNode 或异步内容，也可以写进 `#label` 插槽。[状态、插槽与自定义渲染](https://shadcn.icecreamqaq.com/guide/component-api.html)

## 样式与主题

默认风格为 Nova，搭配 Neutral 配色和 Inter 字体。工具类使用 `sv:` 前缀，主题变量使用 `--sv-*`。给 `<html>` 加上 `sv-dark`，组件和挂载到 `body` 的弹层就会一起切换到深色。

文档底部的调色盘可预览 **9 种风格和 27 套配色**，也能导出自定义主题 JSON。在已加载基础样式的应用中，可以这样启用 Lyra 风格与 Blue 配色。[主题配置与 JSON 导入](https://shadcn.icecreamqaq.com/guide/theming.html)

```ts
import '@icecreamqaq/shadcn/themes.css'
import { applyThemePreset, createThemePreset } from '@icecreamqaq/shadcn/themes'

applyThemePreset(createThemePreset('lyra', 'blue'))
```

## 参与开发

克隆仓库后，使用 Bun 安装依赖并启动本地文档站。

```sh
bun install --frozen-lockfile
bun run docs:dev
```

| 命令 | 用途 |
| --- | --- |
| `bun run dev` | 运行独立的 Vue 示例应用 |
| `bun run build` | 在 `dist/` 生成 ESM、类型声明和样式表 |
| `bun run typecheck` · `bun run test` | 检查类型、公开导出、SSR 和样式隔离 |
| `bun run docs:build && bun run test:docs` | 构建文档并验证组件演示的交互与窄屏布局 |
| `bun run test:package` | 将实际 `.tgz` 安装到临时 Vue 项目，验证构建和浏览器交互 |

浏览器测试支持本机 Chrome，也可通过 `CHROME_PATH` 指定可执行文件。遇到组件问题，可以在 Issue 中附上复现用法，代码和文档改进欢迎提交 PR。[Issues](https://github.com/IceCream-QAQ/Shadcn/issues) · [Pull Requests](https://github.com/IceCream-QAQ/Shadcn/pulls)

<details>
<summary>维护者指南 · npm 发布与文档部署</summary>

GitHub Actions 使用 Bun 构建和测试安装包及 VitePress 文档。推送 `master` 会部署 EdgeOne 预览站。单独上线文档时，将要发布的更改合入 `deploy/wiki` 并执行 `git push origin deploy/wiki`，工作流会验证文档示例并部署到 EdgeOne 正式站。推送 `vX.Y.Z` 版本分支会发布对应版本的 npm 包，并向 EdgeOne 正式站上传预先构建的 `edgeone-docs.zip`。手动运行工作流可以下载测试通过的制品。[发布工作流](./.github/workflows/publish.yml)

发布使用 [npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/)。在 npm 包设置中选择 GitHub Actions，仓库所有者填 `IceCream-QAQ`，仓库名填 `Shadcn`，工作流文件名填 `publish.yml`，环境名留空，并允许直接执行 `npm publish`。只有发布任务具有 `id-token: write` 权限，通过 OIDC 获取临时发布凭证，无需配置 npm 令牌。

文档部署使用[直接上传](https://pages.edgeone.ai/document/direct-upload)类型的 EdgeOne Pages 项目，项目名填入 Actions 变量 `EDGEONE_PROJECT_NAME`，令牌填入 Secret `EDGEONE_API_TOKEN`。

</details>

## 许可证与致谢

本项目的原创代码和文档采用 **Apache License 2.0**。引入的 shadcn-vue 组件代码和预设样式沿用 MIT 许可证，随包字体采用 SIL Open Font License 1.1。[许可证全文](./LICENSE) · [第三方许可声明](./THIRD-PARTY-NOTICES) · [上游组件源码](https://github.com/unovue/shadcn-vue/tree/eba11c3b87259a46826c6372bb794ef7fcc98127)
