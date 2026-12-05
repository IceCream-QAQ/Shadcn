# @icecreamqaq/shadcn 组件规范

## 组件开发约束

### 根组件与内部部件

- 从调用方最常写的模板设计根组件。一个 `<s-dialog>` 可以声明标题、描述、触发器和页脚，遮罩与内容容器由组件生成。`<s-attachment>` 可以直接表达一个带预览和下载操作的附件。
- 判断是否公开子组件，看父组件需要从它读取什么。选项的值、菜单的层级、表格的列定义、步骤编号、问题的字段名都值得保留为声明节点。标题、图标、说明、页脚等展示区域使用属性和插槽。供布局外独立操作的触发器可以保留为公开组件，例如 SidebarTrigger。
- 将语义部件放在对应的组件分组内。已有 Reka UI 原语能提供焦点管理、选中、弹层定位或表单语义时，复用其行为，由封装层负责本库的状态契约、结构和样式。分组 `index.ts` 只导出调用方实际使用的组件、类型和工具。
- 行为契约相同的组件优先复用现有实现。例如 Select 和 Combobox 共用选项声明、比较和标签解析，Input 和 Textarea 共用编辑控件逻辑，RadioButton 和 CheckboxButton 共用按钮组接缝规则。修复共享逻辑时核对两端调用方。[选项集合](./src/components/select/collection.ts) · [编辑控件](./src/components/input/text-control.ts) · [按钮组样式](./src/components/toggle-group/segments.ts)

### 属性转发与生命周期

- 明确每个属性最终落到哪个 DOM 元素。包装器先消费自己的展示属性，再把 `id`、`name`、`disabled`、`readonly`、`required`、`aria-*` 和输入事件转交给实际控件。多层根节点显式分配 `$attrs`，一次用户操作只触发一次对应更新。保留调用方传入的可访问名称，字段说明和错误信息通过 ID 关联。
- 原生表单语义同样属于契约。只读文本框仍可聚焦、复制并参与表单提交，禁用字段跳过编辑和提交。自定义选择控件暴露 `name` 或 `required` 时，表单提交值和校验结果要与用户看到的选择一致。
- Input 和 Textarea 的 `class`、`style` 作用于整个可见输入框。带附加区时，表单属性和键盘焦点仍属于内部编辑器。动态增减前后缀时保留值、焦点和光标选区。`#control` 提供 `controlProps`、`value`、`updateValue`，自定义编辑器通过同一通道更新。
- 提供 `as`、`asChild` 或触发器插槽时，说明哪个元素接收委托。调用方提供单个根元素后，角色、ARIA、事件、样式和焦点引用应落在同一个元素上。Progress 的自定义根应保留进度语义与可见填充，空插槽时仍能渲染默认轨道。
- 组件须支持 Node SSR 和客户端水合。标签、说明与控件之间使用稳定 ID，按实例保存交互状态。访问 DOM、测量尺寸和注册全局监听放在客户端生命周期内，卸载时释放监听、观察器和待执行的动画帧。观察尺寸后若要写回影响同一元素布局的值，应避开本次观察回调并跳过无变化的写入。

## 对外 API 约束

### 命名、入口与类型

- 公开组件的命名导出、运行时名称和全局注册名使用 `S` 加 PascalCase，例如 `SInputOtp`。脚本中导入 `SInputOtp`，模板中写作 `<s-input-otp>`。prop 在 TypeScript 中写作 `defaultValue`，模板绑定写作 `default-value`。组合式与选项式使用相同的 props、事件和插槽。已有无前缀别名继续指向同一个组件。
- 包根入口和 `@icecreamqaq/shadcn/<分组>` 子路径的同名导出指向同一实现。按需导入支持 WebStorm 自动补充 import。`@icecreamqaq/shadcn/plugin` 提供全局组件类型，`app.use()` 负责运行时注册。新增公开组件时同步分组导出、总入口与生成的类型和 IDE 元数据。[组件总入口](./src/components/index.ts) · [插件入口](./src/plugin.ts) · [声明生成](./scripts/build-types.ts)
- 在组件定义中声明 props、事件载荷与插槽作用域，让调用方能从 TypeScript 获得提示。有限选项使用联合类型，表格行和选项值的类型贯穿配置、回调与插槽。普通更新保持导入路径、默认行为和已公开的签名兼容。约定弃用的组件保留 `@deprecated` 和替代用法。
- 模型更新事件传新值。确认、取消、提交等允许调用方拦截的操作传原始事件，并在执行默认动作之前处理 `preventDefault()`。例如 AlertDialog 中被取消的确认操作应保留打开状态。

### 受控与非受控状态

参考 Naive UI，对每个由用户操作、且父组件有理由接管的状态同时提供受控值、初始值和更新事件。各状态可以独立选择模式。

| 状态 | 父组件持有 | 组件自行管理 |
| --- | --- | --- |
| 输入或选择值 | `v-model`，即 `modelValue` 与 `update:modelValue` | `default-value` |
| 弹层开关 | `v-model:open` 与 `update:open` | `default-open` |
| 搜索词、页码、排序 | `v-model:search`、`v-model:page`、`v-model:sort` | `default-search`、`default-page`、`default-sort` |

- 以 `undefined` 判断受控值是否提供。`false`、`0`、`''`、`[]` 都是合法的受控值。类型允许 `null` 时，遵守该组件约定的空值语义。可选布尔 prop 需要保留“未传入”时的 `undefined`。
- 初始值只在初始化时读取。非受控模式由组件保存后续值并发出更新事件。受控模式也发出同一事件，以父组件回写的值为准。例如传入 `:open="false"` 后点击触发器，应请求打开，父组件保持 `false` 时弹层应保持关闭。
- 原生输入会先改变 DOM，多选控件可能先改内部数组。父组件拒绝更新时，显示值、选中标记和实际表单值都应恢复到受控值。对数组创建独立快照，避免就地修改传入的 prop。优先复用 `useControllableState`、`useNativeModel`、`useArrayInputModel`。[状态实现](./src/lib/controllable.ts)
- 尺寸、外观等只读配置直接使用 prop。由状态推导的结果从同一份数据计算，例如进度百分比由 `modelValue` 和 `max` 得出，问卷完成度由答案得出。需要让调用方读取时，通过插槽作用域或事件暴露结果。

### 展示内容与渲染优先级

- `ValueAble<T>` 接受 `T`、`() => T`、`Promise<T>`、`() => Promise<T>`。`DisplayAble` 允许以上述四种形式提供字符串、Vue 组件、VNode 或 VNode 数组。沿用公共类型，保持属性、选项配置和分组标签的接受范围一致。[值类型](./src/lib/value-able.ts) · [展示类型](./src/lib/display-able.ts)
- 使用 `DisplayAble` 的展示属性同时开放同名插槽。有内容的同名插槽优先，同一位置只渲染一次。例如 `s-option` 按 `#label`、默认插槽、`label` 属性的顺序取标签。`s-option-group` 的默认插槽留给组内选项，标题用 `label` 或 `#label`。
- 反馈内容和自定义渲染使用 `RenderContent<Scope>`，支持组件引用、`{ component, props }` 注册项、VNode、渲染回调和作用域插槽。渲染回调与相应插槽共享上下文，例如 Dialog 页脚的 `open`、`close`，表格单元格的 `row`、`column`、`value`。普通字符串按文本显示。[内容渲染](./src/lib/render-content.ts)
- 使用现有渲染器区分取值工厂、函数式组件与读取作用域的渲染回调。触发器与选项列表共享同一标签的解析结果，切换标签后只显示当前来源的结果。VNode 数组保持顺序，复用 VNode 时克隆。富内容的搜索与键盘定位使用明确的 `textValue`，选择模型始终使用原始 `value`。[展示渲染](./src/lib/display.ts)

### 集合与表单组件

参考 Element Plus，需要读取下级元数据的组件同时支持数组配置与语义子组件。两种形式应具有相同的值、禁用、选中、键盘和事件行为。按组件约定处理两种来源并存的情况。

| 组件 | 公开边界 |
| --- | --- |
| Select、Combobox | 共用 `s-option` 和 `s-option-group`。根组件的声明子节点只接受这两种，组内只接受 `s-option`。`value` 必填并保留原类型，对象值可通过 `by` 指定比较规则。`options` 支持同样的分组。Select 将 `aria-label`、`placeholder` 放在根组件上，内部生成触发器、选中值、内容区和滚动按钮。 |
| Menu、Table | Menu 接受带 `children` 的 `options` 树或菜单项、子菜单声明。Table 接受 `data` 和 `columns`，也支持 `s-table-column`。混用列时配置列在前，声明列跟随模板顺序。`row-key` 标识行，排序后行内状态应跟随原记录。DataTable 也可接收已有的 TanStack 表格实例。 |
| Stepper、Questionnaire、Tabs | 数组入口为 `items`。模板中用 `s-stepper-item` 声明步骤编号，用 `s-questionnaire-item` 的字段名关联选项或输入，用 `s-tab-pane` 的值关联标签和面板。 |
| Breadcrumb、Accordion、Carousel | 简单集合可传 `items`，定制条目可声明 `s-breadcrumb-item`、`s-accordion-item`、`s-carousel-item`。Breadcrumb 的 `#separator` 定制分隔符，AccordionItem 的 `#icon` 定制该项图标，Carousel 的 `#prev`、`#next` 定制导航按钮。 |
| Calendar、Pagination | 根组件根据日期范围或记录总数生成网格和页码。通过 `#day` 或 `#page` 定制单项内容，同时保留该项的选择与键盘行为。 |
| Switch、Checkbox | 右侧标签用 `label` 或 `#label`。Switch 另支持可空的 `left-label` 与 `#left-label`，默认留空。Checkbox 只提供右侧标签。点击标签与点击控件效果一致，标签内独立的链接或按钮保留自己的操作。 |
| ButtonGroup、RadioGroup、CheckboxGroup、ToggleGroup | ButtonGroup 排列普通操作按钮。表单按钮式单选、多选分别用 `type="button"` 的 RadioGroup 和 CheckboxGroup，既接受 `options`，也支持 `s-radio-button`、`s-checkbox-button`。单选保留一个值，多选使用数组。Toggle 表示按下状态，ToggleGroup 用 `single` 或 `multiple` 表达选择方式。 |
| Input、Textarea、InputOtp | 单行用 Input，多行用 Textarea，两者的 `prefix`、`suffix`、`top`、`bottom` 均接受属性或同名插槽。原生输入属性直接写在组件上。验证码和 PIN 使用字符串模型的 InputOtp，`mask` 只遮挡可见字符，保留前导零及完整模型值。PinInput 已弃用，旧 InputGroup 的能力已并入前两种编辑器。 |

声明节点要支持 `v-if`、`v-for`、增删与重排。收集时展开 Vue Fragment、忽略空白和注释，保留有效节点的顺序与稳定键。Select 和 Combobox 优先使用声明插槽并按允许的层级解析，避免把普通包装元素里的任意后代当成选项。[通用声明节点](./src/lib/declaration-nodes.ts) · [选项声明](./src/components/select/declarations.ts)

## 组件设计规范

### 主题与样式隔离

- 默认遵循 shadcn-vue 的 Nova 风格、Neutral 配色与 Inter 字体。颜色、圆角、间距和字号取自主题或组件已有变体。卡片使用 `--sv-card` 与 `--sv-card-foreground`，弹层使用 `--sv-popover` 与 `--sv-popover-foreground`。背景、文字、图标和焦点环在浅色、深色及自定义配色下都要可辨。
- 组件使用独立的 Tailwind CSS v4 前缀，例如 `sv:flex`、`sv:hover:bg-accent`。通过 `data-sv-ui` 限定基础样式，`data-slot` 标识部件。触发器转发 `data-slot` 时，用已有的 `data-sv-part` 标识实际样式节点。宿主引入 `@icecreamqaq/shadcn/style.css` 即可获得默认样式，其他预设从 `@icecreamqaq/shadcn/themes.css` 加载。
- `class` 支持字符串、数组和对象。在约定的可见节点合并类名，例如 `cn(buttonVariants({ variant, size }), props.class)`，让使用方可覆盖同类工具样式。扩大点击区域、增加包装层或修改预设时，保留已有样式定位点及覆盖行为。[类名合并](./src/lib/cn.ts) · [预设部件映射](./src/styles/presets/slots.ts)
- 深色主题使用 `sv-dark`，局部主题沿 DOM 子树继承。Teleport 内容应在实际挂载位置取得主题。整页深色时，挂在 `body` 的菜单、对话框和通知也要有正确的前景、背景及关闭按钮颜色。通知支持显式主题时，优先尊重调用方的选择。

### 状态、交互与布局

- **变体与尺寸**。`variant` 表达操作层级或状态，例如 `outline` 用于描边、`destructive` 用于风险操作。`size` 调整控件高度、内边距和图标空间。切换为按钮外观的单选和多选仍分别保留 radio 和 checkbox 的角色、键盘操作及值类型。
- **状态可区分**。悬停、键盘焦点、选中、按下、半选、禁用和校验无效按各自语义呈现。Checkbox 的半选用横线、全选用对勾，并分别向辅助技术报告 `mixed` 和 `true`。Toggle 的开与关要有持续可见的差异。禁用时控件和标签同步反映状态，点击与键盘均不能改变值。
- **焦点与名称**。优先使用原生交互元素和 Reka 的 ARIA 语义。仅含图标的操作提供可访问名称，装饰图标从读屏文本中排除。键盘焦点环可见。组内方向键与排列轴、阅读方向一致，原生编辑区保留光标操作。模态弹窗约束焦点，支持 Escape 关闭的浮层在关闭后恢复焦点到触发器。
- **组合控件**。横向、纵向及 RTL 都要保留正确的首尾圆角。紧贴的按钮共用一条接缝，有间距时恢复独立轮廓。选中项和相邻按钮不能遮住焦点环。选项分组、附加区和标签可操作时，注意点击目标的实际范围。
- **内容布局**。图标、正文和操作区分别占据空间。Alert 的 SVG、文本图标或自定义 `#icon` 都应与文字留有间距，省略图标时标题和说明贴齐内容边缘。长标签应能换行或按组件约定截断。窄屏下验证码格可收缩并保留分隔线，原生多选列表保留可浏览的行高。
- **浮层与滚动**。按可用空间定位菜单、提示和日期面板，在视口边缘允许避让。长对话框应能从标题滚到末尾且能关闭，Drawer 的可见高度对应实际停靠点。滚动区保持由自身承担溢出，消息列表关闭自动跟随后，追加内容应保留用户的阅读位置。
- **动效与方向**。动画响应 `prefers-reduced-motion`。纵向轮播应能沿纵轴翻页，步骤连接线和菜单指示器与真实条目对齐。主题、尺寸或方向改变时，布局仍应反映相同的值与交互状态。
