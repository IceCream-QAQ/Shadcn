# 样式与主题

组件包已经编译好 `@icecreamqaq/shadcn/style.css`。工具类、颜色变量和暗色开关都有独立的名称，在同一页面可以继续使用宿主应用的 Tailwind 配置。

## 内置风格与调色盘

基础样式表直接提供 Nova 的紧凑布局、Inter 字体和 Neutral 配色。点击页面底部的「Nova · 默认主题」还可选择 New York、Vega、Maia、Lyra、Mira、Luma、Sera 和 Rhea。「内置配色」能为同一风格切换浅色与深色配色。风格沿用 Lucide 图标，包内附带五款拉丁可变字体，中文使用系统字体回退。[上游风格注册表](https://github.com/unovue/shadcn-vue/tree/eba11c3b87259a46826c6372bb794ef7fcc98127/apps/v4/registry/styles)

点击刷子进入「主参数调节」。右侧调色盘可以编辑色彩、字体、圆角、阴影和尺寸。浅色和深色的颜色独立保存，其他参数用于两种外观。修改主题色会自动选择黑色或白色的前景文字，也可以单独指定文字色。

选择内置卡片会载入该预设。展开面板后，下载按钮在纯内置状态下提示「内置风格无需下载」。自定义参数后会下载 `.theme.json` 文件，重置按钮会恢复 Nova 与 Neutral。当前预览会随翻页和刷新保留。

## 在应用中使用预设

在应用入口依次加载基础 CSS 和包内的主题 CSS，然后选择风格和配色。以下示例将 Lyra 与 Blue 配色应用到整个页面，挂载到 `body` 的对话框和菜单也会跟随。

```ts
import '@icecreamqaq/shadcn/style.css'
import '@icecreamqaq/shadcn/themes.css'
import { applyThemePreset, createThemePreset } from '@icecreamqaq/shadcn/themes'

applyThemePreset(createThemePreset('lyra', 'blue'))
```

要还原调色盘中的自定义外观，将下载的文件放入项目，直接导入配置。使用 SSR 的应用可在客户端挂载时调用。文档中的全部风格和配色标识可分别从 `themeStyles`、`themePalettes` 读取。

```ts
import { applyThemePreset } from '@icecreamqaq/shadcn/themes'
import preset from './shadcn-vue-lyra-blue.theme.json'

applyThemePreset(preset)
```

## 命名空间

| 用途 | 示例 |
| --- | --- |
| 工具类与变体 | `sv:h-10`、`sv:hover:bg-accent`、`sv:md:flex` |
| 主题变量 | `--sv-background`、`--sv-primary`、`--sv-radius` |
| 组件的基础样式作用域 | 组件根元素上的 `data-sv-ui` |
| 暗色主题 | 应用于祖先节点的 `sv-dark` |

## 覆盖颜色和圆角

将应用的主题 CSS 放在组件库样式之后。前景和背景变量配对修改，可让按钮文字在两种外观下都保持清晰。

```css
:root {
  --sv-primary: #262626;
  --sv-primary-foreground: #ffffff;
  --sv-radius: 0.75rem;
}

.sv-dark {
  --sv-primary: #e5e5e5;
  --sv-primary-foreground: #171717;
}
```

卡片使用 `--sv-card` 和 `--sv-card-foreground`，浮层使用 `--sv-popover` 和 `--sv-popover-foreground`。输入框边框和焦点环分别使用 `--sv-input` 和 `--sv-ring`。

## 暗色模式与弹层

在浏览器中为 `document.documentElement` 切换 `sv-dark`，即可同时覆盖页面内容和通过 Teleport 挂载到 `body` 的对话框、菜单。使用 SSR 时，可以在服务端输出相同的 HTML 类名，或在挂载后切换。

```ts
document.documentElement.classList.toggle('sv-dark', true)
```

在局部容器上设置 `sv-dark` 时，颜色只在该 DOM 子树中继承。Sonner 的通知语义色还能通过 `<s-toaster :theme="dark ? 'dark' : 'light'" />` 与应用的主题状态同步。

## 调整单个组件

`class` 接受字符串、数组或对象。内置的同类工具会合并，例如以下按钮会使用 `sv:h-10` 对应的高度。

<api-style-code>
<template #composition>

<<< @/guide/examples/checkout-button.vue

</template>
<template #options>

<<< @/.vitepress/generated/guides/checkout-button.vue

</template>
</api-style-code>

发布的 CSS 只包含组件库实际使用的 `sv:` 工具类。额外的尺寸、布局或媒体查询可以像示例中的 `checkout-button` 一样，写在应用自己的样式中。
