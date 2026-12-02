# @icecreamqaq/shadcn

Vue 3 组件库，默认采用 shadcn-vue 的 Nova 风格、Inter 字体和 Neutral 配色。发布包包含编译后的 ESM、Vue 和 TypeScript 类型声明，以及使用 `sv:` 前缀的独立 CSS。项目使用 Bun 安装依赖、运行示例和构建。

## 中文组件文档

[在线组件文档](https://shadcn.icecreamqaq.com) · [快速开始](https://shadcn.icecreamqaq.com/guide/getting-started.html) · [样式与主题](https://shadcn.icecreamqaq.com/guide/theming.html)

0.3.0 将 InputGroup 的单行和多行能力分别合入 Input 和 Textarea。升级时需要替换旧入口和标签，按钮式单选、多选分别使用 RadioGroup 和 CheckboxGroup。[从 0.2.0 升级](https://shadcn.icecreamqaq.com/guide/getting-started.html#migrate-0-3) · [从 0.1.0 升级](https://shadcn.icecreamqaq.com/guide/getting-started.html#migrate-0-2)

文档站可按名称或用途检索 73 个组件组，并查阅从发布声明生成的 API。在侧栏「组件目录」下方可以切换选项式和组合式 API，选择会自动保存。每组都提供相应的实时预览和完整源码，模板使用小写短横线标签，区块依次为 `template`、`script` 和可选的 `style`。

组件页将常用外观和交互做成独立的属性示例卡片。用卡片上的单选项比较取值，可操作预览并复制当前配置的 Vue 源码。页面目录和 API 表中带链接的属性名都能直达对应卡片，完整 API 表可检索全部公开属性。

在仓库中运行 `bun run docs:dev` 可启动本地文档站。`bun run docs:build` 会检查全部示例并生成 `docs/.vitepress/dist/`，`bun run docs:preview` 可预览构建产物。

## 安装到其他 Vue 项目

在 Vue 3.5.40 或更高的 Vue 3 项目中，从 npm 安装组件库。

```sh
bun add @icecreamqaq/shadcn
```

如需验证仓库源码，可在组件库目录生成本地安装包。

```sh
bun install --frozen-lockfile
bun pm pack
```

在 Vue 应用中安装生成的文件。以下以 `0.3.0` 为例，假设两个项目位于同一父目录。

```sh
bun add ../Shadcn-VUE/icecreamqaq-shadcn-0.3.0.tgz
```

在应用入口引入一次样式。这个 CSS 已包含组件所需的工具类、主题、动画和 Sonner 样式，应用可以直接使用。

```ts
// main.ts
import "@icecreamqaq/shadcn/style.css"
```

根入口支持命名导入，每个组件组也提供单独的入口。Vue 由宿主应用提供。

组件统一使用 `S` 前缀。导入 `SInput` 后，在 Vue 模板中使用 `<s-input v-model="email" />`。

```ts
import { SInput } from "@icecreamqaq/shadcn/input"
```

如需在整个应用中使用这些标签，可在应用入口注册插件。`/plugin` 同时提供全局组件的 TypeScript 类型。

```ts
import { createApp } from "vue"
import ShadcnVue from "@icecreamqaq/shadcn/plugin"
import "@icecreamqaq/shadcn/style.css"
import App from "./App.vue"

createApp(App).use(ShadcnVue).mount("#app")
```

```vue
<template>
  <s-dialog v-model:open="open" title="订单详情" description="订单已确认，正在准备发货。">
    <template #trigger><s-button :variant="variant">查看详情</s-button></template>
    <template #footer="{ close }"><s-button @click="close()">完成</s-button></template>
  </s-dialog>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SButton, type ButtonVariants } from "@icecreamqaq/shadcn/button"
import { SDialog } from "@icecreamqaq/shadcn/dialog"

const open = ref(false)
const variant: ButtonVariants["variant"] = "outline"
</script>
```

消息正文可以直接写成 `<s-bubble>已保存</s-bubble>`。字段、弹层等组件用具名插槽定制布局。Select、Menu、Table 等集合组件支持数据配置和模板声明。Tabs 用一个 `<s-tab-pane>` 关联标签和正文，命令与弹出菜单也能直接声明条目。Calendar、Pagination 和对话框由根组件生成固定结构，通过具名插槽定制。[组件 API 指南](https://shadcn.icecreamqaq.com/guide/component-api.html)

## 样式与主题

文档底部可以切换 9 种组件风格和 27 套配色。点击刷子可以调色、修改字体、圆角、阴影和尺寸，并下载自定义 JSON。应用中在基础 CSS 之后导入 `@icecreamqaq/shadcn/themes.css`，通过 `@icecreamqaq/shadcn/themes` 的 `applyThemePreset` 应用预设或下载的文件。[使用示例](https://shadcn.icecreamqaq.com/guide/theming.html)

- 工具类使用 Tailwind CSS v4 的前缀语法，例如 `sv:inline-flex`、`sv:hover:bg-accent` 和 `sv:md:flex`。基础样式通过组件上的 `data-sv-ui` 作用于对应元素，弹层通过 Vue Teleport 挂载时也会带上标记。
- 主题变量使用 `--sv-*`。在组件库 CSS 之后覆盖变量即可定制颜色和圆角。给 `<html>` 添加 `sv-dark` 可同步切换页面中的组件和挂载在 `body` 的弹层。局部使用 `sv-dark` 时，其作用域是该元素的 DOM 子树。
- 组件的 `class` 支持字符串、数组和对象。内置的前缀工具类可以覆盖同组默认值，例如 `<s-button class="sv:h-10">`。预编译 CSS 包含本库源代码实际用到的工具类。新增的自定义样式可以使用宿主 CSS 类。

```css
:root {
  --sv-primary: #244bb3;
  --sv-primary-foreground: white;
  --sv-radius: 0.75rem;
}

.sv-dark {
  --sv-primary: #a7bdff;
  --sv-primary-foreground: #142657;
}
```

## 组件范围

上游注册表的 68 组 UI 组件通过以下 67 个入口提供。组合输入框已合并到 Input 和 Textarea，旧 `SInputGroup` 调用请按单行、多行分别迁移。每个表内名称均可用作 `@icecreamqaq/shadcn/<名称>` 的导入路径。[上游组件源码](https://github.com/unovue/shadcn-vue/tree/eba11c3b87259a46826c6372bb794ef7fcc98127/apps/v4/registry/new-york-v4/ui)

| 类别 | 组件组 |
| --- | --- |
| 输入与表单 | button、button-group、checkbox、combobox、field、form、input、input-otp、label、native-select、number-field、pin-input、radio-group、select、slider、switch、tags-input、textarea、toggle、toggle-group |
| 日期与数据 | calendar、range-calendar、chart、progress、table |
| 导航与菜单 | breadcrumb、command、context-menu、dropdown-menu、menubar、navigation-menu、pagination、sidebar、stepper、tabs |
| 弹层与反馈 | alert、alert-dialog、dialog、drawer、hover-card、popover、sheet、sonner、tooltip |
| 内容与布局 | accordion、aspect-ratio、avatar、badge、card、carousel、collapsible、empty、item、kbd、resizable、scroll-area、separator、skeleton、spinner |
| 消息与交互 | attachment、bubble、code-block、marker、message、message-scroller、questionnaire、trace |

PinInput 已弃用，新的验证码与 PIN 输入请使用 `SInputOtp`。为四位 PIN 设置 `:maxlength="4"` 和 `mask`，并用字符串绑定 `v-model`。[InputOtp 遮挡示例](https://shadcn.icecreamqaq.com/components/input-otp.html#masked-pin)

另外提供六个组件组。

| 入口 | 用法 |
| --- | --- |
| `checkbox-group` | CheckboxGroup 以数组绑定多选值。它与 RadioGroup 均可用 `type="button"` 搭配 `options`，也可直接声明 `s-checkbox-button` 或 `s-radio-button`。 |
| `menu` | 通过 `options` 或 `s-menu-item` 与 `s-sub-menu` 声明导航，选中值和展开项可分别受控。 |
| `date-picker` | `SDatePicker` 组合 SCalendar 与 SPopover，接受 `DateValue` 类型的 `v-model`、`locale`、`min-value` 和 `max-value`。 |
| `data-table` | `<s-data-table :table="table" />` 渲染 TanStack Vue Table v9 的 `useTable()` 实例。也可传入 `data` 和 `columns`，或使用 `s-table-column` 声明列。 |
| `typography` | `<s-typography variant="h2">` 提供标题、正文、引用、列表、表格和行内代码等排版。 |
| `toast` | 保留旧版 SToast 组件与 `useToast()`。根入口的 `SToaster`、`toast` 使用 Sonner，旧版对应名称为 `SToastToaster`、`legacyToast`。 |

Attachment、Card 和 Item 可通过根组件的标题、说明和具名插槽组织内容。例如 `<s-attachment title="评审摘要.txt" previewable @preview="openPreview" />` 会生成可用键盘激活的预览按钮。表单字段通过 `#control` 绑定自定义控件。消息滚动区自动创建视口，相邻可调整面板自动生成手柄。数据声明、作用域插槽和状态绑定示例见文档。[状态与渲染](https://shadcn.icecreamqaq.com/guide/component-api.html)

## 本地运行

```sh
bun install --frozen-lockfile
bun run dev           # 打开终端显示的地址，体验示例里的弹窗、表单和主题
bun run build         # 输出 dist/ 中的 JavaScript、声明和 CSS
bun run typecheck
bun run docs:build && bun run test:docs  # 在浏览器中检查构建后的文档示例和窄屏布局
bun run test          # 检查公开入口、SSR、类名合并和 CSS 隔离
bun run test:package  # 在临时 Vue 项目中安装实际 tarball，构建并运行浏览器验证
```

浏览器测试会使用本机的 Chrome 或已安装的 Playwright Chromium，也可通过 `CHROME_PATH` 指定浏览器可执行文件。

## 通过版本分支发布到 npm

`Publish package and docs` 会在推送 `master` 或手动运行时执行 npm 打包、测试与发布预演。Actions 运行页可以下载通过验证的压缩包。推送 `vX.Y.Z` 分支会额外触发 npm 正式发布，分支名决定版本号。例如 `v0.3.0` 会在 runner 的工作副本中生成 `@icecreamqaq/shadcn@0.3.0`。[发布工作流](https://github.com/IceCream-QAQ/Shadcn/blob/master/.github/workflows/publish.yml)

首次自动发布前，在仓库的 Actions Secrets 中添加 `NPM_TOKEN`。使用对 `@icecreamqaq` 作用域有写权限、开启 **Bypass 2FA** 的 npm granular access token。包创建后可在 npm 的 Trusted Publisher 设置中选择 GitHub Actions，填写账户 `IceCream-QAQ`、仓库 `Shadcn`、工作流文件 `publish.yml`，环境名留空，并允许 `npm publish`。配置完成后即可移除用于首次发布的 Secret，后续发布使用 OIDC。[GitHub Secrets 设置](https://github.com/IceCream-QAQ/Shadcn/settings/secrets/actions) · [npm 令牌说明](https://docs.npmjs.com/creating-and-viewing-access-tokens/) · [npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/)

发布 `0.3.0` 时，在要发布的提交上运行以下命令。

```sh
git push origin HEAD:refs/heads/v0.3.0
```

发布任务使用测试通过的同一份 `.tgz`。重复推送同一版本时，已发布压缩包的 SHA-512 相同就跳过上传，内容不同则报错并提示使用新版本号。

## 部署文档到 EdgeOne Pages

同一工作流在 GitHub 的 runner 上使用 Bun 构建组件库、检查示例并生成 VitePress 静态站点。它将 `docs/.vitepress/dist/` 的内容打成 `edgeone-docs.zip`，首页位于 ZIP 根目录。EdgeOne 部署任务从本次运行下载这个制品，校验摘要后直接上传。Actions 运行摘要提供站点地址和控制台部署详情。

| 触发方式 | 文档部署 |
| --- | --- |
| 推送到 `master` | EdgeOne 预览环境（`preview`） |
| 推送到 `vX.Y.Z` 版本分支 | EdgeOne 正式环境（`production`），文档展示对应版本 |
| 手动运行工作流 | 构建文档，提供可下载的静态站点制品 |

在 GitHub 仓库的 **Settings → Secrets and variables → Actions** 中，将目标 Pages 项目名填入变量 `EDGEONE_PROJECT_NAME`，将 Pages 部署令牌填入 Secret `EDGEONE_API_TOKEN`。EdgeOne 侧使用「直接上传」类型的项目，使用预构建 ZIP 部署，构建机器和 Bun 都由 GitHub Actions 提供。[EdgeOne 直接上传说明](https://pages.edgeone.ai/document/direct-upload) · [腾讯云 GitHub Actions 部署文档](https://cloud.tencent.com/document/product/1552/127398)

## 许可证

本项目的原创代码和文档采用 Apache License 2.0（`Apache-2.0`）。[许可证全文](./LICENSE)

来自 `shadcn-vue` 的组件代码和预设样式采用 MIT 许可证，上游版本固定为 `eba11c3b87259a46826c6372bb794ef7fcc98127`。随包字体采用 SIL Open Font License 1.1，各字体的版权声明与许可全文位于 `dist/theme-fonts/`。[第三方许可声明](./THIRD-PARTY-NOTICES)
