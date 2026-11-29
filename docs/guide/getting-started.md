# 快速开始

`@icecreamqaq/shadcn` 是供 Vue 3 应用直接导入的 ESM 组件包，包含编译后的组件、类型声明和独立样式表。宿主应用提供 Vue，兼容范围为 `^3.5.40`。

## 生成安装包

在组件库仓库执行以下命令。`bun pm pack` 会自动构建源码，并在仓库根目录生成以版本号命名的安装包，例如 `icecreamqaq-shadcn-0.1.0.tgz`。

```sh
bun install --frozen-lockfile
bun pm pack
```

## 安装到应用

首个公开版本发布后，可通过 `bun add @icecreamqaq/shadcn` 安装。使用本地压缩包时，进入 Vue 项目并填写实际文件路径。以下以 `0.1.0` 为例，假设应用与组件库仓库位于同一父目录。

```sh
bun add ../Shadcn-VUE/icecreamqaq-shadcn-0.1.0.tgz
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

## 运行本文档

```sh
bun run docs:dev       # 开发服务器
bun run docs:build     # 检查示例类型并生成静态站点
bun run docs:preview   # 预览静态站点
```

静态站点位于 `docs/.vitepress/dist/`。组件页从 `docs/catalog/` 的中文说明、`docs/demos/` 的可运行示例和 `dist/types/` 的发布声明生成。
