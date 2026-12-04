# 导入与类型

每个组件组都公开独立的 ESM 子路径。组件页列出该入口导出的组件、函数、常量和类型。导入路径可直接用于 Vite、支持 ESM 的构建工具以及 Node SSR。

## 组件命名空间

组件使用 `S` 前缀。文档示例在脚本中导入 `SInput`，在模板中使用 `<s-input>`。复合名称遵循同一规则，例如 `STabPane` 对应 `<s-tab-pane>`，`SInputOtp` 对应 `<s-input-otp>`。

在 WebStorm 开启自动导入时，按需使用组件的页面可以直接在模板里输入 `<SBut`。选中 `SButton` 后，WebStorm 会把 `import { SButton } from '@icecreamqaq/shadcn'` 写入当前文件的 `<script setup>`。

<api-style-code>
<template #composition>

<<< @/guide/examples/email.vue

</template>
<template #options>

<<< @/.vitepress/generated/guides/email.vue

</template>
</api-style-code>

## 全局注册

在应用入口安装一次插件，各页面即可直接使用带前缀的组件。使用 `/plugin` 入口也会为 Vue 模板加载全局组件类型和自动补全。

```ts
import { createApp } from 'vue'
import ShadcnVue from '@icecreamqaq/shadcn/plugin'
import '@icecreamqaq/shadcn/style.css'
import App from './App.vue'

createApp(App).use(ShadcnVue).mount('#app')
```

引入 `/plugin` 就会在该项目中启用全局组件声明。WebStorm 在页面和子组件中补全 `SButton` 时，只会插入标签。运行时注册由上例的 `app.use(ShadcnVue)` 完成。包也通过 `@icecreamqaq/shadcn/web-types.json` 提供组件、属性、事件和插槽的名称索引。

包根入口的默认导出也是同一个运行时插件。已有项目若从根入口导入默认插件，将这行导入改为上例的 `/plugin` 路径即可启用相同的全局补全。按需使用时直接导入具体组件即可。原有 `Input`、`Button` 等命名导出仍可使用，函数和类型沿用 `toast`、`ButtonVariants` 等名称。库内 Vue 组件的运行时名称也使用前缀，例如按名称缓存输入框时可写 `<keep-alive include="SInput">`。

## 两种导入方式

```ts
import { SButton, type ButtonVariants } from '@icecreamqaq/shadcn/button'
import { SDialog, STabs, STabPane } from '@icecreamqaq/shadcn'

const variant: ButtonVariants['variant'] = 'outline'
```

子路径适合明确依赖范围。多个组件也可以统一从根入口导入。两处导出指向同一组件，应用引入一份 CSS 即可。

## 响应式值与插槽

按每个组件页的签名选择 `v-model`。例如 SSwitch 更新布尔值，SDialog 通过 `v-model:open` 更新打开状态。部分组件通过插槽直接提供内部状态。

<api-style-code>
<template #composition>

<<< @/guide/examples/notifications.vue

</template>
<template #options>

<<< @/.vitepress/generated/guides/notifications.vue

</template>
</api-style-code>

在 `#trigger` 插槽中放置单个可交互元素，属性、事件和键盘焦点就会传递到该元素。完整示例见[对话框](/components/dialog)和[下拉菜单](/components/dropdown-menu)。

## 通知入口

| 方案 | 挂载组件 | 触发通知 |
| --- | --- | --- |
| [Sonner](/components/sonner) | 从 `@icecreamqaq/shadcn/sonner` 导入 `SToaster` | 同一入口的 `toast.success('保存成功')` |
| [旧版 SToast](/components/toast) | 从 `@icecreamqaq/shadcn/toast` 导入 `SToastToaster` | 同一入口的 `useToast().toast({ title: '保存成功' })` |

在根入口，`SToaster` 和 `toast` 对应 Sonner，`SToastToaster` 和 `legacyToast` 对应旧版。请将每套通知的调用函数与相应挂载组件搭配。

## 服务端渲染

在 SSR 入口导入 ESM 组件，客户端应用入口负责加载 CSS。以下示例可在安装组件包和 Vue 的 Node 项目内运行。

```js
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { SButton } from '@icecreamqaq/shadcn/button'

const app = createSSRApp(() => h(SButton, { variant: 'outline' }, () => '保存'))
const html = await renderToString(app)
```
