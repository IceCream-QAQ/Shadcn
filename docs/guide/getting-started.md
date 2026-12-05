# 快速开始

`@icecreamqaq/shadcn` 是供 Vue 3 应用直接导入的 ESM 组件包，包含编译后的组件、类型声明和独立样式表。宿主应用提供 Vue，兼容范围为 `^3.5.40`。

## 安装到应用

在 Vue 项目中从 npm 安装组件库。

```sh
bun add @icecreamqaq/shadcn
```

在应用入口引入样式一次即可使用 Nova 和 Neutral 配色。这份 CSS 包含组件使用的工具类、主题变量、动画和通知样式，适用于已有 Tailwind 和仅使用普通 CSS 的应用。

```ts
// main.ts
import { createApp } from 'vue'
import '@icecreamqaq/shadcn/style.css'
import App from './App.vue'

createApp(App).mount('#app')
```

## 使用第一个组件

下面的按钮每次点击都会更新计数。选项式示例通过 `data`、`methods` 等选项组织逻辑，组合式示例写在 `<script setup>` 中。

点击侧栏「组件目录」下方的「选项式」或「组合式」即可切换，全站示例会跟随你的选择。手机上先打开「文档导航」。

<api-style-code>
<template #composition>

<<< @/guide/examples/counter.vue

</template>
<template #options>

<<< @/.vitepress/generated/guides/counter.vue

</template>
</api-style-code>

组件以 `SButton` 名称导入，在模板中写作 `<s-button>`。可在按钮文档试用组件并查看全部变体与尺寸。[按钮文档](/components/button) · [组件命名空间与全局注册](/guide/imports#全局注册)

## 复制含第三方 API 的示例

基础组件可直接从组件包导入。部分示例还在应用代码中调用其他包，例如用日期对象指定初始值，或用 TanStack 创建表格实例。复制这类示例时，将源码中直接导入的包声明为应用依赖。

| 示例 | 应用直接使用的依赖 |
| --- | --- |
| 日期运算与区间类型 | `@internationalized/date@^3.12.2`、`reka-ui@^2.10.5` |
| 图表系列与坐标轴 | `@unovis/vue@1.8.1`、`@unovis/ts@1.8.1` |
| 数据表格实例 | `@tanstack/vue-table@^9.1.2` |
| 示例中的 Lucide 图标 | `@lucide/vue@^1.28.0` |

## 从 0.2.0 升级 {#migrate-0-3}

**InputGroup 的根导出和 `@icecreamqaq/shadcn/input-group` 子路径已移除。** 原来在 `input-props` 中传入的 `placeholder`、`disabled`、`rows` 等原生属性，现在直接写在编辑组件上。两种编辑器都支持 `v-model`、`default-value` 和附加内容插槽。

| 原用法 | 0.3.0 写法 |
| --- | --- |
| `<s-input-group>` 配合 `#prefix`、`#suffix` | 从 `@icecreamqaq/shadcn/input` 导入 `SInput`，改用 `<s-input>`，前后缀可用属性或同名插槽 |
| `<s-input-group multiline>` 配合 `#top`、`#bottom` | 从 `@icecreamqaq/shadcn/textarea` 导入 `STextarea`，改用 `<s-textarea>`，直接传入行数和上下附加区 |
| `<s-pin-input>` 逐格绑定字符数组 | PinInput 已标记弃用。迁移到 `<s-input-otp :maxlength="4" mask>` 时，将模型改为字符串，例如 `"0427"` |

旧入口中的 `inputGroupAddonVariants`、`inputGroupButtonVariants` 及对应类型随入口一起移除。自定义附加区可在上述插槽内设置样式。原来通过默认插槽替换编辑控件的写法，请改用 `#control="{ controlProps }"` 并把 `controlProps` 绑定到自定义控件。

单选和多选按钮组分别使用 `<s-radio-group type="button">` 和 `<s-checkbox-group type="button">`。两者都接受 `options` 数组，也可用 `<s-radio-button>` 或 `<s-checkbox-button>` 声明子项。[输入框示例](/components/input) · [多行文本示例](/components/textarea) · [单选按钮](/components/radio-group#button-options) · [多选按钮](/components/checkbox-group#button-options)

## 从 0.1.0 升级 {#migrate-0-2}

0.2.0 调整了复合组件的公开导出。升级时，将旧部件的导入和对应模板一起替换。全局注册的应用也需要更新模板标签。

| 0.1.0 的用法 | 0.2.0 的写法 |
| --- | --- |
| Select 的 `s-select-trigger`、`s-select-value`、`s-select-content` 和 `s-select-item` | 把 `aria-label`、`placeholder` 放到 `s-select`，直接声明 `s-option` 或 `s-option-group`。 |
| Tabs 分别声明 `s-tabs-trigger` 和 `s-tabs-content` | 用一个 `s-tab-pane` 关联 `value`、`label` 和默认插槽中的正文。 |
| Card、Attachment 单独导入标题、说明、操作或预览部件 | 使用根组件的 `title`、`description` 和 `#actions`。附件预览使用 `previewable` 和 `@preview`。 |
| Dialog 使用 `s-dialog-trigger`、`s-dialog-content` 和页脚部件 | 在 `s-dialog` 上使用 `#trigger`、默认插槽和 `#footer="{ close }"`。 |
| FormField 使用 `s-form-item`、`s-form-control` 和错误部件 | 在 `s-form-field` 上设置 `label`、`description`；自定义控件在 `#control` 中绑定 `componentField` 或 `field`。 |

组件页列出每个子路径的公开导出，并提供可运行的组合式与选项式示例。[组件 API 指南](/guide/component-api)

## 生成安装包

如需在应用中验证仓库源码，在组件库目录执行以下命令。`bun pm pack` 会构建源码并生成以版本号命名的安装包。

```sh
bun install --frozen-lockfile
bun pm pack
```

例如，应用和组件库位于同一父目录时，可在应用中安装本地的 `0.4.1`。

```sh
bun add ../Shadcn-VUE/icecreamqaq-shadcn-0.4.1.tgz
```

## 运行本文档

```sh
bun run docs:dev       # 开发服务器
bun run docs:build     # 检查示例类型并生成静态站点
bun run docs:preview   # 预览静态站点
```

静态站点位于 `docs/.vitepress/dist/`。组件页从 `docs/catalog/` 的中文说明、`docs/demos/` 的可运行示例和 `dist/types/` 的发布声明生成。
