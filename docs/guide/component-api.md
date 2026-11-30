# 状态与渲染

## 让组件记录状态，或交给父组件

`default-*` 在初始化时读取一次，随后组件记录用户操作。需要在父组件中验证、拒绝或持久化一次更新时，传入当前值并监听对应的 `update:*` 事件。`v-model` 会把这两步连起来。两种模式都可以监听更新。

| 交互 | 父组件持有 | 组件持有初始值 |
| --- | --- | --- |
| 输入、选项、开关、页签和表单值 | `v-model` | `default-value`，表单也支持 `initial-values` |
| 弹窗、菜单、日期面板 | `v-model:open` | `default-open` |
| 日期选择和日历显示月份 | `v-model`、`v-model:placeholder`（日历） | `default-value`、`default-placeholder` |
| 导航菜单选中项、展开项 | `v-model`、`v-model:expanded-keys` | `default-value`、`default-expanded-keys` |
| 命令窗口查询、组合框查询 | `v-model:search` | `default-search` |
| 页码、轮播索引、普通表格排序 | `v-model:page`、`v-model:index`、`v-model:sort` | `default-page`、`default-index`、`default-sort` |
| 侧栏桌面端、移动端展开 | `v-model:open`、`v-model:open-mobile` | `default-open`、`default-open-mobile` |
| 可调整面板尺寸、折叠 | `v-model:size`、`v-model:collapsed` | `default-size`、`default-collapsed` |
| 整组面板的尺寸 | `v-model:layout` | `default-layout`，每项对应一个面板，单位由面板的 `size-unit` 决定 |
| 消息列表滚动位置 | `v-model:scroll-position` | `default-scroll-position`，支持像素偏移、`start`、`end` 和 `last-anchor` |

例如 `<s-select default-value="team" :options="teams" />` 自行保存选择。使用 `<s-select :model-value="team" :options="teams" @update:model-value="requestTeam" />` 时，可以先检查权限，再由 `requestTeam` 给 `team` 赋值。省略绑定或传 `undefined` 可使用默认值。`false`、`0` 和空字符串都是有效的受控值。一个组件的多个状态可以分别选择模式。

问卷的答题状态、日期范围是否完整、表单校验结果都由实际输入推导。可通过插槽或事件读取这些结果。

## 用数据或子组件声明内容

| 组件 | 配置写法 | 模板写法 |
| --- | --- | --- |
| Select | `options` 数组，每项含 `value` 和 `label` | 直接放置 `s-select-item`，也可自行组合触发器和弹出内容 |
| Menu | `options` 数组，以 `children` 递归声明子菜单 | `s-menu-item` 和可嵌套的 `s-sub-menu` |
| DropdownMenu、ContextMenu、Menubar、NavigationMenu | `options` 菜单树 | 原有 Trigger、Content、Item 等子组件 |
| Table、DataTable | `data` 和 `columns` | `s-table-column` 的 `#default` 与 `#header`。Table 也接受原生表格结构子组件 |
| Tabs、Accordion、Stepper、Breadcrumb、Carousel | `items` 数组 | 各组件的 Item、Trigger 等子组件 |
| NativeSelect、Combobox、Command、RadioGroup、ToggleGroup | `options` 数组 | 对应选项子组件 |

Select、NativeSelect、Combobox 和 Command 的选项可以用 `{ label, options: [...] }` 分组。普通表格可以将配置列和声明列混用，配置列排在前面。`row-key` 接收字段名或函数。声明列支持 `v-if` 和 `v-for`。多级表头在配置中用 `children`，在声明列上用 `#columns` 放入子列。已有 TanStack 实例时，可继续用 `<s-data-table :table="table" />`，排序与行模型由该实例管理。

<demo-frame :composition-demo="CompositionDemo" :options-demo="OptionsDemo">
<template #composition>

<<< @/guide/examples/collections.vue

</template>
<template #options>

<<< @/.vitepress/generated/guides/collections.vue

</template>
</demo-frame>

### 在模板里声明菜单

快捷跳转和导航菜单可以共用同一个选中值。下面用子组件声明选项，菜单自行保存展开状态。

<api-style-code>
<template #composition>

<<< @/guide/examples/menu-children.vue

</template>
<template #options>

<<< @/.vitepress/generated/guides/menu-children.vue

</template>
</api-style-code>

## 自定义内容

Select、Combobox 和 Command 的 `#option` 与 `render-option` 收到相同的 `{ option }`。Menu 的标签收到 `{ option }`，表格单元格收到 `{ row, rowIndex, column, value }`。配置可以传文本、`h()` 创建的 VNode、返回 VNode 的函数，或 `{ component: MyComponent, props: { ... } }`。其中 `component` 可以是导入的组件对象，也可以是应用全局注册的组件名。组件会收到相同的作用域参数。

插槽可以覆盖相应的配置。表格先使用列自己的插槽或渲染器，然后使用表格级别的 `#cell`、`#header`。Alert 和 Empty 的标题、描述、图标，Dialog 和 AlertDialog 的标题、描述、页脚，以及旧版 Toaster 的标题、描述、操作区，都提供插槽。弹窗页脚的作用域含有 `close()`。默认通知支持 `toast.success(h('strong', '已保存'))`。

### 用一个组件安排展示内容

| 组件 | 常用属性 | 插槽 |
| --- | --- | --- |
| Attachment | `title`、`description`、`state`、`media-variant` | `#media`、`#title`、`#description`、`#actions` |
| Card | `title`、`description`、`content` | `#header`、`#title`、`#description`、`#actions`、`#content`、`#footer` |
| Item | `title`、`description`、`variant`、`media-variant` | `#header`、`#media`、`#title`、`#description`、`#content`、`#actions`、`#footer` |
| Message | `avatar`、`header`、`footer` | 默认插槽放正文，`#avatar`、`#header`、`#footer` 放对应内容 |
| Bubble | `variant`、`align`、`reactions-side`、`reactions-align` | 默认插槽放气泡正文，`#reactions` 放回应 |
| Marker | `variant`、`icon` | 默认插槽放标记文字，`#icon` 放装饰图标 |
| CodeBlock | `title`、`line-numbers`、`wrap`、`start-line` | 默认插槽放代码，`#header`、`#title`、`#actions`、`#footer` 定制标题栏和页脚 |
| TraceLine | `status`、`title`、`description` | `#icon`、`#title`、`#description` 定制单行记录 |

表中具名插槽都可写成同名渲染属性。例如用 `title="评审摘要.txt"` 显示文件名，用 `#title` 定制标题。附件的插槽和渲染函数可以读取 `{ state }`。开启 `previewable` 后，组件通过原生按钮发出 `preview` 事件，`#actions` 可单独放置下载链接。预览的展开状态和目标 ID 可通过 `preview-props` 传给按钮。

Card 和 Item 使用快捷布局时，正文依次取 `#content`、默认插槽或 `content` 属性。仅使用默认插槽时，仍可自行组装完整布局。Attachment 的默认插槽也支持原有子组件。参见[附件示例](/components/attachment)、[卡片示例](/components/card)与[列表项示例](/components/item)。

### 触发器与弹层

Drawer、Sheet、Popover、HoverCard、Tooltip 和 Collapsible 都可以用 `#trigger` 放一个按钮或链接，用默认插槽或 `#content` 放正文。插槽接收 `open`。Drawer、Sheet 和 Popover 还提供 `close()`。Drawer 和 Sheet 的 `title`、`description`、`footer` 支持文本、VNode、组件、渲染函数及同名插槽。面板方向、对齐或无障碍属性可通过 `content-props` 传给内容部件。多个工具提示可以置于同一个 TooltipProvider 下，共享延迟设置。

### 字段、输入与日期

Field 的默认插槽放一个输入控件，`label`、`description`、`error` 可以写成属性或同名插槽。组件会复用控件的 ID 或生成一个 ID，将说明、错误与控件关联。校验表单可直接在 FormField 上使用相同区域，从默认插槽取 `componentField` 绑定控件。`#error` 仅在校验失败时渲染，并提供 `message`。

InputGroup、NumberField 和 TagsInput 都能自动生成可编辑的输入框。`input-props` 可传入 `placeholder`、`aria-label` 等原生属性。InputGroup 用 `#prefix`、`#suffix`、`#top`、`#bottom` 放附加内容。NumberField 用 `#decrement`、`#increment` 定制按钮，TagsInput 用 `#tag="{ value, index }"` 定制标签。

InputOtp 根据 `maxlength` 生成字符格，PinInput 根据 `length` 生成独立输入框。两者的 `#cell` 都提供从零开始的 `index` 和显示字符 `char`。Calendar 和 RangeCalendar 的 `#day` 接收日期对象 `day`、本地化数字 `dayValue` 和选中、禁用等状态。Pagination 的 `#page` 接收页码和当前页标志，`#prev`、`#next` 可更换翻页文字。

<script setup>
import DemoFrame from '../.vitepress/theme/DemoFrame.vue'
import CompositionDemo from './examples/collections.vue'
import OptionsDemo from '../.vitepress/generated/guides/collections.vue'
</script>
