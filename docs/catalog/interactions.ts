import type { ComponentDoc } from './types'

export default {
  tour: {
    exportName: 'STour', label: '定位引导',
    description: '逐步突出页面上的目标元素，并在旁边说明当前操作。',
    api: [
      ['steps / s-tour-step', 'TourStepOptions[] / 声明节点', '可传步骤数组或依次声明 s-tour-step。声明插槽优先，target 支持元素、Vue 模板引用、取值函数或 CSS 选择器。目标尚未挂载时提示显示在视口中央。'],
      ['open / step', 'boolean / number', '使用 v-model:open 和 v-model:step 接管开关与从零开始的步骤，或通过 default-open、default-step 指定初值。'],
      ['#trigger', '{ open }', '提供一个可聚焦的按钮。弹层触发事件与无障碍属性委托给这个元素。'],
      ['@finish', '(event: MouseEvent) => void', '在最后一步点击完成时触发。可以阻止默认关闭，或在此保存当前用户的完成记录。'],
    ],
  },
  menu: {
    exportName: 'SMenu', label: '菜单',
    description: '展示多级导航。选中项和展开项可以独立绑定，数据数组和模板子菜单使用相同的交互。',
    api: [
      ['SMenu.options', 'readonly MenuOption[]', '按 key、label、children 和 href 声明菜单树，也可以在默认插槽内使用 SMenuItem 和 SSubMenu。'],
      ['SMenu.modelValue / defaultValue', 'string | number | null', '当前选中项与初始选中项，支持 v-model。'],
      ['SMenu.expandedKeys / defaultExpandedKeys', 'readonly MenuKey[]', '当前或初始展开的子菜单。通过 v-model:expanded-keys 绑定。'],
      ['SMenu.renderLabel / #label', '{ option }', '使用组件、VNode、渲染函数或作用域插槽绘制标签。'],
    ],
  },
  breadcrumb: {
    exportName: 'SBreadcrumb', label: '面包屑',
    description: '展示当前位置到上级目录的路径，让用户直接返回任一层级。',
    api: [
      ["items / s-breadcrumb-item", "BreadcrumbEntry[] / 子组件", "每个条目给出 label、href。根组件生成列表和分隔符。"],
      ["s-breadcrumb-item.current / disabled", "boolean", "当前页呈现 aria-current。禁用项不能导航。"],
      ["s-breadcrumb-item.as / asChild", "元素或组件 / boolean", "可以用按钮执行应用内导航，或把链接行为交给路由组件。"],
      ["#label / #separator", "插槽", "条目支持富内容标题。分隔符插槽接收后一个条目的 index。"],
    ],
  },
  command: {
    exportName: 'SCommand', label: '命令面板',
    description: '让用户输入名称筛选命令，并用鼠标或键盘执行匹配项。',
    api: [
      ["options / 默认插槽", "CommandEntry[] / 子组件", "数据支持分组。模板中直接放 s-command-item 或 s-command-group，组内放条目。用 separator 为分组添加分隔线。"],
      ["placeholder / aria-label / #empty", "文本 / 插槽", "配置内置搜索框及空结果提示。"],
      ["autoFocus", "boolean", "搜索框默认在挂载时获得焦点。内嵌在页面中时可设为 false。"],
      ["search / defaultSearch", "string", "通过 v-model:search 绑定搜索词，或仅设置初值。"],
      ["s-command-item.label / shortcut", "DisplayAble、同名插槽", "text-value 可以为富内容提供搜索文字。@select 在点击或键盘确认时触发。"],
      ["s-command-dialog.open / defaultOpen", "boolean", "用 #trigger 打开命令弹窗，默认插槽沿用 Command 的声明方式。"],
    ],
  },
  'context-menu': {
    exportName: 'SContextMenu', label: '上下文菜单',
    description: '右键或长按目标元素，在操作位置打开与当前对象相关的菜单。',
    api: [
      ["options / 默认插槽", "MenuOption[] / 子组件", "使用 s-menu-item、s-sub-menu 和 s-menu-group 声明右键菜单。"],
      ["#trigger / triggerLabel", "插槽 / DisplayAble", "右键或长按触发区域打开。pressOpenDelay 设置触摸长按时间。"],
      ["open / defaultOpen", "boolean", "控制菜单的打开状态或设置初值。"],
      ["s-menu-item.type / checked", "checkbox、boolean", "用 v-model:checked 绑定勾选，或用 default-checked 设置初值。支持 indeterminate 半选状态。普通命令用 @select。"],
    ],
  },
  'dropdown-menu': {
    exportName: 'SDropdownMenu', label: '下拉菜单',
    description: '从按钮展开一组就地操作，也可以使用单选项切换排序、视图等设置。',
    api: [
      ["options / 默认插槽", "MenuOption[] / 子组件", "支持普通命令、勾选、单选分组、分隔线和多级子菜单。"],
      ["open / defaultOpen / #trigger", "boolean / 插槽", "可以独立控制打开状态并提供自己的按钮。"],
      ["contentProps", "对象", "设置 align、sideOffset 和浮层的无障碍名称。"],
      ["s-menu-group.type / modelValue / defaultValue", "radio-group、MenuKey", "单选组内的 s-menu-item.value 对应选中值。"],
      ["s-menu-item.shortcut / #shortcut", "DisplayAble / 插槽", "展示快捷键。@select.prevent 可以保持菜单打开。"],
    ],
  },
  menubar: {
    exportName: 'SMenubar', label: '菜单栏',
    description: '将文件、视图等命令组织为并排的顶级菜单，支持键盘切换。',
    api: [
      ["options / 默认插槽", "MenuOption[] / 子组件", "并排的顶级 s-sub-menu 定义各菜单的标题和条目。"],
      ["modelValue / defaultValue", "string", "绑定打开的顶级菜单或设置其初值。"],
      ["s-menu-group / s-menu-item / s-sub-menu", "子组件", "菜单内可混用单选组、勾选项和子菜单，键盘方向键可继续导航。"],
      ["loop", "boolean", "允许焦点在首尾菜单之间循环。"],
    ],
  },
  'navigation-menu': {
    exportName: 'SNavigationMenu', label: '导航菜单',
    description: '将页面链接归为可展开的导航分组，也可以在同一行摆放直接链接。',
    api: [
      ["options / 默认插槽", "MenuOption[] / 子组件", "用 s-menu-item 的 href 创建直接链接，用 s-sub-menu 放一组链接。"],
      ["modelValue / defaultValue", "string", "绑定打开的分组或设置初值。"],
      ["viewport", "boolean", "默认在共享视口中展示导航内容。开启 indicator 可显示活动分组指示器。"],
      ["#content / option.content", "{ option }", "自定义内容面板。链接、分组的 #label 可以提供富内容标题。"],
    ],
  },
  pagination: {
    exportName: 'SPagination', label: '分页',
    description: '根据总条数和每页数量计算页码，用前后翻页按钮或页码定位结果。',
    api: [
      ["showTotal / #total / pageSizes", "boolean / 作用域插槽 / number[]", "显示总数和页容量选择器。#total 接收 total、page 和 itemsPerPage。用 v-model:items-per-page 接管容量，或用 default-items-per-page 初始化；接受用户的新容量后请求切回第一页。"],
      ["page / defaultPage", "number", "通过 v-model:page 同步当前页，页码从 1 开始。"],
      ["total / itemsPerPage", "number", "指定总条数和每页条数。"],
      ["#page / #prev / #next", "插槽", "页码插槽接收 page 和 active，前后按钮接收当前分页状态。"],
      ["showFirstLast / #first / #last / #ellipsis", "boolean / 插槽", "增加首页与末页按钮，或替换页码间的省略号。"],
    ],
    note: '分页组件负责页码状态。数据切片或新的网络请求由应用根据当前页处理。',
  },
  sidebar: {
    exportName: 'SSidebar', label: '侧边栏',
    description: '用分组和菜单组织工作区导航，可配置桌面端的展开形式和活动项目。',
    api: [
      ["items / 默认插槽", "SidebarItemOption[] / 子组件", "平铺项目或使用 s-sidebar-group 组织 s-sidebar-menu-item。分组配置使用 type 为 group。"],
      ["modelValue / defaultValue", "MenuKey", "选中项目。通过 v-model:expanded-keys 或 default-expanded-keys 管理子菜单展开。"],
      ["#header / #content / #footer", "插槽", "自定义侧栏的三个区域。条目提供 #icon、#label、#badge、#action 和 #children。"],
      ["s-sidebar-provider.#main", "{ open, openMobile, toggleSidebar }", "提供插槽即可生成与侧栏并列的 main 区域，也可独立使用 s-sidebar-inset。"],
      ["s-sidebar-provider.open / openMobile", "boolean", "桌面与移动端分别支持 v-model:open、v-model:open-mobile 及对应的默认值。"],
      ["s-sidebar-trigger / rail", "组件 / boolean", "外部触发按钮和可选边缘开关共享 Provider 状态。"],
    ],
  },
  stepper: {
    exportName: 'SStepper', label: '步骤条',
    description: '呈现流程的当前步骤，并按业务规则允许用户回到或跳到其他步骤。',
    api: [
      ["SStepper.v-model / defaultValue", "number", "控制当前步骤编号或设置初始步骤，默认从 1 开始。"],
      ["SStepper.linear / orientation", "boolean、方向", "默认按顺序前进。关闭 linear 可直接点击后续步骤，orientation 可设为 vertical。"],
      ["SStepper.items", "StepperEntry[]", "按顺序配置步骤，使用 step 或 value 作编号。也可以直接在根组件内声明 s-stepper-item。"],
      ["SStepperItem.step / disabled / completed", "number、boolean", "每步的编号、禁用状态和显式完成状态。"],
      ["SStepperItem.title / label / description / icon", "DisplayAble、同名插槽", "每步自动生成触发按钮、指示器和连接线。默认插槽也可以提供标题，插槽提供 step、state。"],
    ],
  },
  tabs: {
    exportName: 'STabs', label: '选项卡',
    description: '在同一区域内切换相关内容，每个标签关联一个内容面板。',
    api: [
      ["选中页签与滚动", "自动", "初始值、深链接、标签增删或容器尺寸变化时，标签栏会把当前项滚到可见位置，并保留页面原有的滚动位置与焦点。"],
      ["items / s-tab-pane", "PanelItem[] / 子组件", "每个面板提供 value、label 和正文。组件自动关联标签与面板。"],
      ["modelValue / defaultValue", "string | number", "绑定当前标签或指定初始标签。"],
      ["s-tab-pane.label / #label / #content", "DisplayAble / 插槽", "默认插槽也可放正文。disabled 禁用标签，force-mount 保持内容挂载。"],
      ["aria-label / activationMode / orientation", "文本 / 模式 / 方向", "为标签列表命名，配置焦点激活方式和方向键。"],
    ],
  },
  alert: {
    exportName: 'SAlert', label: '提示框',
    description: '在页面中就地呈现需要留意的状态和说明，例如编辑权限或归档结果。',
    api: [
      ["closable / visible / defaultVisible / @close", "boolean / MouseEvent", "启用关闭按钮，使用 v-model:visible 接管显示状态。close 事件先于默认关闭动作，preventDefault() 可以保留提示。"],
      ['SAlert.variant', '"default" | "destructive"', '默认用于普通提示，destructive 用于强调风险或错误。'],
      ['title / description', 'RenderContent', '提供提示标题与说明，可以用 #title、#description 覆盖。'],
      ['#icon', 'slot', '提供提示图标，也可以传入 icon 属性。'],
    ],
    note: 'SAlert 根元素带有 role="alert"。需要用户确认的操作可使用 AlertDialog。',
  },
  'alert-dialog': {
    exportName: 'SAlertDialog', label: '确认对话框',
    description: '执行需要确认的操作前展示影响范围，并给用户明确的取消与确认选项。',
    api: [
      ["SDialogProvider / useDialog()", "应用内弹窗宿主 / DialogActions", "在组件树中放置一个宿主，子组件在 setup 中调用 useDialog()。await confirm() 得到布尔结果，await alert() 等待提示关闭。多个请求按调用顺序显示。"],
      ["createDialogService()", "DialogService", "需要在路由或普通函数中调用时，为每个 Vue 应用创建一个服务并传给宿主的 service。宿主卸载会结束队列，待确认的操作返回 false。"],
      ["showCancel", "boolean", "声明式弹窗默认显示取消按钮，设为 false 时只保留确认操作。"],
      ["open / defaultOpen / #trigger", "boolean / 插槽", "使用触发按钮或程序控制打开状态。"],
      ["title / description / content / footer", "RenderContent、同名插槽", "给弹窗提供名称、说明、正文与页脚，插槽接收 open、close。"],
      ["confirmLabel / cancelLabel", "RenderContent", "设置内置确认及取消按钮文字，也可以用 #confirm-label、#cancel-label。默认焦点在取消按钮。"],
      ["@confirm / @cancel", "MouseEvent", "事件可以调用 preventDefault() 暂停关闭，多用于校验和异步确认。"],
    ],
  },
  dialog: {
    exportName: 'SDialog', label: '对话框',
    description: '在当前页面上方完成独立任务，例如填写表单、重命名或编辑设置。',
    api: [
      ["dismissOnOutside / dismissOnEscape / showCloseButton", "boolean", "分别控制外部交互、Escape 和右上角的关闭按钮。content-props 的底层事件监听器仍然生效。"],
      ["width / maxWidth / centered / @closed", "number | string / boolean / 事件", "指定宽度时仍受视口约束。centered 对齐标题和页脚操作。closed 在实际离场完成后触发，适合清理数据。关闭请求被拒绝或重新打开打断离场时，保留当前内容。"],
      ["open / defaultOpen / #trigger", "boolean / 插槽", "通过触发器、初值或 v-model:open 打开对话框。"],
      ["title / description / content / footer", "RenderContent、同名插槽", "默认插槽可放正文，#footer 可以调用 close()。"],
      ["scrollable / contentProps", "boolean / 对象", "内容较长时启用滚动布局。content-props 中可设置 showCloseButton 和浮层属性。"],
      ["modal", "boolean", "默认将交互与焦点限制在弹窗中。"],
    ],
  },
  drawer: {
    exportName: 'SDrawer', label: '抽屉',
    description: '从屏幕边缘展开操作面板，可通过拖动或关闭按钮收起。',
    api: [
      ['SDrawer.#trigger / #title / #description / #footer', '{ open, close }', '触发器插槽接收一个按钮或链接，默认插槽放正文。可通过 content-props 定制面板，并在页脚调用 close()。'],
      ['SDrawer.open', 'boolean', '使用 v-model:open 读取或设置抽屉状态。'],
      ['SDrawer.swipeDirection', '"up" | "down" | "left" | "right"', '关闭时的滑动方向。默认 down，对应从底边展开。'],
      ['SDrawer.snapPoints', '(number | string)[]', '定义可停留的位置，支持比例、像素值或 CSS 长度字符串。'],
    ],
  },
  'hover-card': {
    exportName: 'SHoverCard', label: '悬停卡片',
    description: '在悬停或聚焦成员名、引用等元素时显示相关资料。',
    api: [
      ['SHoverCard.#trigger / #content', '作用域插槽', '用 #trigger 放单个可交互元素，正文可以用默认插槽、#content 或 content 属性。content-props 传给内容部件。'],
      ['SHoverCard.openDelay', 'number', '指针进入后打开卡片的延迟，默认 700 毫秒。'],
      ['SHoverCard.closeDelay', 'number', '指针离开后关闭卡片的延迟，默认 300 毫秒。'],
      ['SHoverCard.enableTouch', 'boolean', '启用触摸点按后展开卡片，默认关闭。'],
      ['contentProps.sideOffset', 'number', '与触发器的间隔，默认 4 像素。'],
    ],
  },
  popover: {
    exportName: 'SPopover', label: '弹出面板',
    description: '在触发器旁展示轻量设置或额外信息，用户可以在浮层内完成操作。',
    api: [
      ["SPopconfirm", "定位确认框", "用 #trigger 指定单个操作按钮，通过 title、description、confirmLabel、cancelLabel 或同名插槽设置内容。支持 v-model:open 与 default-open。confirm、cancel 传原始点击事件，可用 preventDefault() 保持打开。"],
      ['SPopover.#trigger / #content', '作用域插槽', '用 #trigger 放单个可交互元素，正文可以用默认插槽、#content 或 content 属性。content-props 传给内容部件。'],
      ['SPopover.open', 'boolean', '使用 v-model:open 控制显示和关闭。'],
      ['contentProps.align', '"start" | "center" | "end"', '沿触发器对齐，默认 center。'],
      ['contentProps.sideOffset', 'number', '面板与触发器之间的像素间隔，默认 4。'],
    ],
  },
  sheet: {
    exportName: 'SSheet', label: '侧滑面板',
    description: '从页面边缘打开一块工作区，适合查看详情、勾选清单或编辑较长表单。',
    api: [
      ['SSheet.#trigger / #title / #description / #footer', '{ open, close }', '触发器插槽接收一个按钮或链接，默认插槽放正文。可通过 content-props 定制面板，并在页脚调用 close()。'],
      ['SSheet.open', 'boolean', '使用 v-model:open 控制面板状态。'],
      ['contentProps.side', '"top" | "right" | "bottom" | "left"', '设置展开边缘，默认 right。'],
    ],
  },
  sonner: {
    exportName: 'SToaster', label: '消息通知',
    description: '通过函数发送短时提示，可带说明、撤销按钮或关闭按钮。',
    api: [
      ['SToaster.position', 'Position', '设置通知出现的位置，例如 top-center 或 bottom-right。'],
      ['SToaster.closeButton', 'boolean', '给通知提供关闭按钮。'],
      ['toast.success(message, options)', '函数', '发送成功通知，返回消息 ID。'],
      ['options.action', '{ label, onClick }', '在消息中加入操作，例如撤销刚刚的更改。'],
      ['toast.dismiss(id)', '函数', '按消息 ID 关闭通知。'],
    ],
    note: '在应用布局挂载一个 SToaster，业务组件即可调用同一分组的 toast。',
  },
  tooltip: {
    exportName: 'STooltip', label: '工具提示',
    description: '在用户悬停或用键盘聚焦控件时补充一条简短的操作说明。',
    api: [
      ['STooltip.#trigger / #content', '作用域插槽', '用 #trigger 放单个可交互元素，正文可以用默认插槽、#content 或 content 属性。content-props 传给内容部件。'],
      ['STooltipProvider.delayDuration', 'number', '同一提供者下打开提示的延迟，本组件库默认为 0 毫秒。'],
      ['contentProps.side', '"top" | "right" | "bottom" | "left"', '指定提示相对触发器的首选方向。'],
      ['contentProps.sideOffset', 'number', '提示与触发器的像素间隔，默认 4。'],
    ],
    note: '图标按钮应拥有自己的可访问名称。STooltip 适合补充操作细节。',
  },
  toast: {
    exportName: 'SToast', label: '旧版轻提示',
    description: '为沿用旧版 shadcn-vue SToast API 的界面提供短暂的操作反馈。',
    api: [
      ['SToast.title / description / action', 'RenderContent、同名插槽', '也可以在 s-toast-toaster 内直接声明 s-toast，设置 default-open 或使用 v-model:open。'],
      ['SToastToaster', '组件', '挂载通知提供者、视口和当前消息。'],
      ['useToast().toast(options)', '函数', '发送消息，支持 title、description、duration 和 variant 等选项。'],
      ['options.variant', '"default" | "destructive"', '设置消息样式。'],
      ['useToast().dismiss(id?)', '函数', '传入字符串 ID 关闭指定消息，省略 ID 则关闭当前消息。'],
    ],
    note: '示例从 @icecreamqaq/shadcn/toast 导入旧版 SToastToaster。根入口的 SToastToaster 也对应此宿主，SToaster 对应 Sonner。',
  },
  accordion: {
    exportName: 'SAccordion', label: '手风琴',
    description: '把相关内容分为带标题的折叠项，用于常见问题或分组说明。',
    api: [
      ["type / modelValue / defaultValue", "single 或 multiple", "单选绑定字符串，多选绑定数组。collapsible 允许收起最后一项。"],
      ["items / s-accordion-item", "PanelItem[] / 子组件", "用 value 声明唯一条目，触发器和展开区域由组件生成。"],
      ["s-accordion-item.label / content", "DisplayAble、同名插槽", "默认插槽放正文。用 #icon 定制展开图标。"],
    ],
  },
  collapsible: {
    exportName: 'SCollapsible', label: '折叠面板',
    description: '用一个触发器控制单个内容区域的展开与收起。',
    api: [
      ['SCollapsible.#trigger / #content', '作用域插槽', '用 #trigger 放单个可交互元素，正文可以用默认插槽、#content 或 content 属性。content-props 传给内容部件。'],
      ['SCollapsible.open', 'boolean', '使用 v-model:open 同步折叠状态。'],
      ['SCollapsible.defaultOpen', 'boolean', '设置非受控初始状态，默认收起。'],
      ['SCollapsible.disabled', 'boolean', '启用后禁止通过触发器改变状态。'],
    ],
  },
  resizable: {
    exportName: 'SResizablePanelGroup', label: '可调尺寸面板',
    description: '通过拖动分隔柄或键盘操作，在并排的面板之间重新分配空间。',
    api: [
      ['SResizablePanelGroup.direction', '"horizontal" | "vertical"', '指定面板的排列与调整方向。'],
      ['SResizablePanel.defaultSize / minSize', 'number', '设置初始和最小尺寸，默认以整个分组的百分比计算。'],
      ["handleProps / #handle", "对象或函数 / { index, direction }", "相邻面板自动生成手柄。按从零开始的分界索引配置禁用、名称或热区，也可在边界直接声明 s-resizable-handle。"],
      ['SResizablePanelGroup.@layout', '(sizes: number[]) => void', '布局变化时接收各面板的尺寸数组。'],
    ],
  },
  'scroll-area': {
    exportName: 'SScrollArea', label: '滚动区域',
    description: '在尺寸受限的区域里浏览溢出内容，并控制滚动条的显示时机。',
    api: [
      ['SScrollArea.type', '"auto" | "always" | "scroll" | "hover" | "glimpse"', '控制滚动条何时可见，默认 hover。'],
      ['SScrollArea.scrollHideDelay', 'number', 'hover 或 scroll 模式下，停止交互后隐藏滚动条的延迟，默认 600 毫秒。'],
      ["scrollbars", "vertical / horizontal / both", "指定滚动轴，默认 vertical。滚动条是视口的兄弟元素，两个方向可以独立拖动。"],
    ],
    note: '为滚动区域设置明确的高度，超出视口的内容才会产生纵向滚动。',
  },
} satisfies Record<string, ComponentDoc>
