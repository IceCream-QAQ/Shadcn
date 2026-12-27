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
| Select、Combobox | `options` 数组，每项含 `value` 和 `label` | 在 `s-select` 下直接放 `s-option` 或 `s-option-group`，组内放 `s-option` |
| Menu | `options` 数组，以 `children` 递归声明子菜单 | `s-menu-item` 和可嵌套的 `s-sub-menu` |
| DropdownMenu、ContextMenu、Menubar、NavigationMenu | `options` 菜单树 | `s-menu-item`、`s-sub-menu`；操作菜单还支持 `s-menu-group` |
| Table、DataTable | `data` 和 `columns` | `s-table-column` 的 `#default` 与 `#header`。Table 也接受原生 thead、tbody、tfoot 和行列标签 |
| Stepper | `items` 声明步骤编号、标签、完成与禁用状态 | `s-stepper-item` 的 `#label`、`#icon`、`#description` |
| Questionnaire | `items` 声明题目与答案选项 | `s-questionnaire-item` 内放 `s-questionnaire-choice` 或 `s-questionnaire-input` |
| Tabs、Accordion、Breadcrumb、Carousel | `items` 数组 | `s-tab-pane`、`s-accordion-item`、`s-breadcrumb-item`、`s-carousel-item` |
| RadioGroup、CheckboxGroup | `options` 数组，`type="button"` 生成按钮 | `s-radio-button`、`s-checkbox-button` 声明按钮。普通表单项使用 `s-radio-group-item`、`s-checkbox` |
| NativeSelect、Command、ToggleGroup | `options` 数组 | NativeSelect 使用原生 `option`、`optgroup`，其余组件支持对应的条目声明 |

Select、NativeSelect、Combobox 和 Command 的选项可以用 `{ label, options: [...] }` 分组。Select 的 `aria-label`、`placeholder` 直接写在根组件上。选项和组的 `label` 都使用包根入口导出的 `DisplayAble` 类型。字符串、Vue 组件、VNode 和 VNode 数组都可以直接传入，也可以通过零参函数、Promise 或异步零参函数提供。数组中的节点按顺序渲染。选项的 `value` 保留原类型。对象可用 `by` 指定比较字段或比较函数。

接受 `DisplayAble` 的属性也可以用同名插槽提供内容。比如 `s-option` 和 `s-option-group` 都支持 `#label`。单个选项还可以简写成 `<s-option value="team">团队可见</s-option>`。选项依次使用有内容的 `#label`、默认插槽或 `label` 属性，两个插槽都提供 `{ value }`。分组的 `#label` 用于标题，默认插槽用于放置选项。使用 `options` 数组时，在 Select 上用 `#option` 和 `#group-label` 定制选项和分组标题。[Select 示例](/components/select)

Combobox 和 Select 共用 Option 与 OptionGroup。搜索词可用 `v-model:search` 单独绑定。富内容标签可用 `text-value` 设置稳定的过滤文字。

### 选择器的值类型

从 0.7.0 起，`options` 中的值决定 `v-model`、`default-value`、更新事件和插槽的类型。字符串选项会拒绝数字模型。分组子项也参与推断。需要保留混合值时，可以直接传入含多种值的数组，或用 `satisfies SelectEntry[]` 检查结构并保留原始类型。

从 0.7.1 起，[分组和普通选项混用](/components/combobox)时，只从可选项的 `value` 推断类型。分组本身和空组不会引入额外的 `undefined`。例如下方两项的多选结果为 `string[]`。

```ts
const options = [
  { label: '研发', options: [{ label: '前端', value: 'web' }] },
  { label: '运维', value: 'ops' },
]
```

Select 和 Combobox 的 `id`、`title`、`aria-label`、`aria-labelledby`、`aria-describedby`、`aria-invalid`、`aria-errormessage`、`@focus` 和 `@blur` 作用于触发按钮。严格模板下可直接写 `aria-label`。

| 用法 | 更新事件的值 |
| --- | --- |
| 字符串单选 | `string` |
| 字符串多选 | `string[]` |
| 字符串单选 Select 开启 `clearable` | 默认是 `string \| null`，传入 `:clear-value="0"` 后为 `string \| 0` |
| 字符串单选 Combobox 开启 `clearable` | 清空搜索词时保留选中值。另开 `reset-model-value-on-clear` 时，默认可收到 `null`，也可用 `:clear-value="() => undefined"` 指定空值 |

只有声明式选项或数组为空时，组件从绑定值或初始值推断。子组件的值不会自动合并成父组件的类型。如果初始值不能代表所有选项，可以在组件前用 Vue 的 `@vue-generic` 明确值类型。

```vue
<!-- @vue-generic {string | number} -->
<s-select v-model="account">
  <s-option :value="0" label="访客" />
  <s-option value="team" label="团队" />
</s-select>
```

### 页签的插槽和渲染回调

根组件 `<s-tabs>` 的默认插槽提供当前选中值 `modelValue`。每个页签自己的 `value` 来自 `item.value`，即使页签未选中也保持原值。根组件和 `<s-tab-pane>` 的 `#label`、`#content` 以及子面板的默认插槽都提供 `{ item, value }`。

配置数组可以用 `TabItem[]` 标注。`renderLabel` 和每项的 `content` 回调也接收 `TabScope`。这两个类型可从包根入口或 `@icecreamqaq/shadcn/tabs` 导入。

### 按列推断单元格值

普通表格可以将配置列和声明列混用，配置列排在前面。`row-key` 接收字段名或函数。声明列支持 `v-if` 和 `v-for`。多级表头在配置中用 `children`，在声明列上用 `#columns` 放入子列。已有 TanStack 实例时，可继续用 `<s-data-table :table="table" />`，排序与行模型由该实例管理。

在 `TableColumnOptions<Member>[]` 中，`prop: 'id'` 让 `renderCell` 和 `renderOverflow` 读取 `Member['id']`。计算列用 `createTableColumn<Member>()` 单独推断，每列可以返回不同类型。下方示例的编号是数字，设计组列是布尔值。若同时传入 `prop` 和 `accessor`，以访问器的结果为准。

表格级 `#cell` 和 `#overflow` 可能收到不同列的值，`value` 保持 `unknown`，`row` 仍是完整的行类型。给声明式列单独指定字段时，可在 `<s-table-column prop="name">` 前写 `<!-- @vue-generic {Member, 'name'} -->`。

在共享插槽中，可以用 `isTableFieldCell(cell, key)` 按当前列收窄。保留完整的 `cell` 对象，再在分支内读取 `cell.value`。工具函数可从包根入口或 `@icecreamqaq/shadcn/table` 导入。

```vue
<script setup lang="ts">
import { STable, isTableFieldCell } from "@icecreamqaq/shadcn/table"

const rows = [{ id: 1, name: "Ada" }]
</script>

<template>
  <s-table :data="rows" :columns="[{ prop: 'id' }, { prop: 'name' }]" row-key="id">
    <template #cell="cell">
      <span v-if="isTableFieldCell(cell, 'name')">{{ cell.value.toUpperCase() }}</span>
      <span v-else-if="isTableFieldCell(cell, 'id')">{{ cell.value.toFixed(0) }}</span>
    </template>
  </s-table>
</template>
```

判断只匹配直接取值的字段列。即使同名的计算列设置了 `prop`，它也可能通过 `accessor` 返回另一种类型，因此不会匹配。可选字段仍需处理 `undefined`。使用开放字符串索引的行会保留 `unknown`。判断过程不读取字段，也不重复执行访问器。

升级到 0.7.0 时，如果项目曾用 `interface` 继承 `TableColumnOptions`，请改用交叉类型。列配置现在是字段列、计算列和展示列的联合类型。扩展业务属性可以写成 `type MemberColumn = TableColumnOptions<Member> & { visible?: boolean }`。

<demo-frame :composition-demo="CompositionDemo" :options-demo="OptionsDemo">
<template #composition>

<<< @/guide/examples/collections.vue

</template>
<template #options>

<<< @/.vitepress/generated/guides/collections.vue

</template>
</demo-frame>

### 条目、分组和内容

| 组件 | 模板声明 | 数据形式 | 自定义位置 |
| --- | --- | --- | --- |
| Command、CommandDialog | `s-command-group`、`s-command-item` | `options` | `#label`、`#shortcut`、`#empty` |
| Breadcrumb | `s-breadcrumb-item` | `items` | `#label`、`#separator` |
| Tabs | `s-tab-pane` | `items` | `#label` 放标签，默认插槽放面板正文 |
| Accordion | `s-accordion-item` | `items` | `#label`、`#icon`、默认插槽 |
| Carousel | `s-carousel-item` | `items` | `#item`、`#prev`、`#next` |
| DropdownMenu、ContextMenu、Menubar | `s-menu-item`、`s-sub-menu`、`s-menu-group` | `options` | `#label`、`#shortcut`；弹出菜单用 `#trigger` |
| NavigationMenu | `s-menu-item`、`s-sub-menu` | `options` | `#content` 可提供整个导航面板 |
| Sidebar | `s-sidebar-group`、`s-sidebar-menu-item` | `items` | `#header`、`#footer`；条目支持 `#icon`、`#badge`、`#action` |

这些组件的默认插槽用于声明条目。使用配置数组时，在根组件的具名插槽中定制展示。日历和分页由日期或页数自行生成条目。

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

Select 的 `#option` 与 `render-option` 收到 `{ option, label }`，其中 `label` 是异步标签解析后的值。Combobox、Command 的选项和 Menu 的标签提供 `option`，表格单元格提供 `{ row, rowIndex, column, value }`。渲染配置可以传文本、`h()` 创建的 VNode、返回 VNode 的函数，或 `{ component: MyComponent, props: { ... } }`。其中 `component` 可以是导入的组件对象，也可以是应用全局注册的组件名。组件会收到相同的作用域参数。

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

Card 和 Item 的正文依次取 `#content`、默认插槽或 `content`；Empty 可在标题和操作之间直接放正文。多个附件需要横向滚动吸附时，使用 `s-attachment-group` 包裹 `s-attachment`。[附件](/components/attachment) · [卡片](/components/card) · [列表项](/components/item)

### 滚动、记录与可调面板

MessageScroller 的默认插槽放 `s-message-scroller-item`。给条目一个稳定的 `message-id` 即可用 `scrollToMessage` 定位消息。根组件创建视口并处理前插消息时的位置保持。需要把跳转按钮放到列表外时，在共同的 `s-message-scroller-provider` 上绑定滚动状态。

TraceLine 的 `#details` 放折叠详情，`v-model:open` 可控制展开。ResizablePanelGroup 会在相邻的 `s-resizable-panel` 间生成手柄，`handle-props` 接受对象或按边界返回属性的函数。`#handle` 定制手柄图标，显式写出的手柄仍可单独配置。

### 触发器与弹层

Dialog、AlertDialog、Drawer、Sheet、Popover、HoverCard、Tooltip 和 Collapsible 都可以用 `#trigger` 放一个按钮或链接，用默认插槽或 `#content` 放正文。插槽接收 `open`。Dialog、AlertDialog、Drawer、Sheet 和 Popover 还提供 `close()`。Dialog、AlertDialog、Drawer 和 Sheet 的 `title`、`description`、`footer` 支持文本、VNode、组件、渲染函数及同名插槽。面板方向、对齐或无障碍属性可通过 `content-props` 传给内容部件。AlertDialog 自带取消和确认按钮，在 `@confirm` 或 `@cancel` 中调用 `event.preventDefault()` 可保持弹窗打开。多个工具提示可以置于同一个 TooltipProvider 下，共享延迟设置。

### 字段、输入与日期

Field 的默认插槽放一个输入控件，`label`、`description`、`error` 可以写成属性或同名插槽。组件会复用控件的 ID 或生成一个 ID，将说明、错误与控件关联。校验表单可直接在 FormField 上使用相同区域，简单控件可放在默认插槽；复杂布局在 `#control` 中将 `componentField` 或 `field` 绑定到实际控件，字段 ID 和说明会随绑定传入。`errors` 可展示去重后的错误列表，`s-field-set` 的 `legend` 属性或 `#legend` 为字段组命名。`#error` 仅在校验失败时渲染，并提供 `message`。

单行文本使用 `s-input`，多行文本使用 `s-textarea`。两者都支持 `v-model` 和非受控的 `default-value`。用 `prefix`、`suffix`、`top`、`bottom` 传入 `DisplayAble`，或用同名插槽放置附加内容。四个位置可以同时使用，插槽优先，并提供 `{ value, updateValue }`。例如在输入框前展示协议，或在文本域底部统计字数。[Input 示例](/components/input) · [Textarea 示例](/components/textarea)

`id`、`name`、`rows`、`maxlength` 和 `@blur` 等原生属性、事件直接写在组件上。`class` 和 `style` 用于整个可见的输入框。有附加内容时，边框包住编辑区和附加内容。`#control="{ controlProps, value, updateValue }"` 可替换编辑器，支持 `v-model` 的组件可直接绑定 `v-bind="controlProps"`。从旧的 `s-input-group` 迁移时，把 `input-props` 中的属性展开，并用 `s-textarea` 替换 `multiline` 用法。运行时切换两种编辑器时，将同一个 `v-model` 绑定到两者即可保留草稿。

NumberField 和 TagsInput 使用 `input-props` 传入内部输入框的属性。NumberField 用 `#decrement`、`#increment` 定制按钮，TagsInput 用 `#tag="{ value, index }"` 定制标签。

验证码和 PIN 使用 `s-input-otp`。通过 `maxlength` 指定位数，`:groups="[3, 3]"` 将六位码分为两段，`#separator` 可更换分隔符。启用 `mask` 时，`#cell` 的 `char` 对已填格返回 `•`，空格返回 `null`。模型和完成事件保留完整字符串。旧组件 PinInput 已弃用，原有逐位数组请迁移为字符串。[InputOtp 遮挡示例](/components/input-otp#masked-pin)

Calendar 和 RangeCalendar 的 `#day` 接收日期对象 `day`、本地化数字 `dayValue` 和选中、禁用等状态。Pagination 的 `#page` 接收页码和当前页标志，`#prev`、`#next` 可更换翻页文字。设置 `show-first-last` 或提供 `#first`、`#last` 可加入首页、末页按钮。

<script setup>
import DemoFrame from '../.vitepress/theme/DemoFrame.vue'
import { defineAsyncComponent } from 'vue'

const CompositionDemo = defineAsyncComponent(() => import('./examples/collections.vue'))
const OptionsDemo = defineAsyncComponent(() => import('../.vitepress/generated/guides/collections.vue'))
</script>
