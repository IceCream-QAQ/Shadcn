import type { ComponentDoc } from './types'

export default {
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
      ['SBreadcrumbLink.as', 'AsTag | Component', '指定链接的渲染元素，默认为 a。'],
      ['SBreadcrumbLink.asChild', 'boolean', '将链接行为交给插槽内的单个元素，可用于路由链接。'],
      ['SBreadcrumbPage', '默认插槽', '呈现当前页名称，并自动标记 aria-current="page"。'],
      ['SBreadcrumbSeparator', '默认插槽', '分隔相邻层级，传入插槽可以替换默认的人字形图标。'],
    ],
  },
  command: {
    exportName: 'SCommand', label: '命令面板',
    description: '让用户输入名称筛选命令，并用鼠标或键盘执行匹配项。',
    api: [
      ['SCommand.#option / renderOption', '{ option }', '传入 options 时定制每一项的显示。#empty 显示没有匹配项时的提示。'],
      ['SCommandDialog.open', 'boolean', '通过 v-model:open 控制面板的打开状态。'],
      ['SCommandDialog.title / description', 'string', '为对话框提供读屏名称和使用说明。'],
      ['SCommandItem.value', 'AcceptableValue', '为选项提供稳定的值，显示文本用于搜索匹配。'],
      ['SCommandItem.@select', '事件', '在确认选项时执行命令，可在回调中关闭命令面板。'],
      ['SCommandEmpty', '默认插槽', '输入查询且没有匹配项时显示。'],
    ],
    note: '内嵌列表使用 SCommand 作为根节点。SCommandDialog 已包含这个根节点，可直接放入 SCommandInput 和 SCommandList。',
  },
  'context-menu': {
    exportName: 'SContextMenu', label: '上下文菜单',
    description: '右键或长按目标元素，在操作位置打开与当前对象相关的菜单。',
    api: [
      ['SContextMenu.pressOpenDelay', 'number', '触摸或触控笔长按触发所需的毫秒数，默认 700。'],
      ['SContextMenuTrigger.as', 'AsTag | Component', '指定触发区域的元素，默认渲染 span。'],
      ['SContextMenuItem.@select', '事件', '选择菜单项时执行对应操作。'],
      ['SContextMenuItem.variant', '"default" | "destructive"', '区分普通操作和破坏性操作的视觉样式。'],
    ],
  },
  'dropdown-menu': {
    exportName: 'SDropdownMenu', label: '下拉菜单',
    description: '从按钮展开一组就地操作，也可以使用单选项切换排序、视图等设置。',
    api: [
      ['SDropdownMenu.open', 'boolean', '使用 v-model:open 控制展开状态。'],
      ['SDropdownMenuContent.align', '"start" | "center" | "end"', '设置浮层沿触发器对齐的位置。'],
      ['SDropdownMenuContent.sideOffset', 'number', '浮层与触发器之间的像素间距，默认 4。'],
      ['SDropdownMenuRadioGroup.modelValue', 'AcceptableValue', '使用 v-model 同步选中的 SDropdownMenuRadioItem.value。'],
      ['SDropdownMenuItem.@select', '事件', '执行普通菜单项的操作。'],
    ],
  },
  menubar: {
    exportName: 'SMenubar', label: '菜单栏',
    description: '将文件、视图等命令组织为并排的顶级菜单，支持键盘切换。',
    api: [
      ['SMenubar.modelValue', 'string', '当前展开的 SMenubarMenu.value，支持 v-model。'],
      ['SMenubar.loop', 'boolean', '允许键盘焦点在首尾菜单之间循环，默认关闭。'],
      ['SMenubarMenu.value', 'string', '顶级菜单的唯一标识，受控使用时建议显式设置。'],
      ['SMenubarItem.@select', '事件', '选择此项时执行命令。'],
    ],
  },
  'navigation-menu': {
    exportName: 'SNavigationMenu', label: '导航菜单',
    description: '将页面链接归为可展开的导航分组，也可以在同一行摆放直接链接。',
    api: [
      ['SNavigationMenu.modelValue', 'string', '当前展开的 SNavigationMenuItem.value，支持 v-model。'],
      ['SNavigationMenu.viewport', 'boolean', '默认开启，在共享视口内呈现展开的菜单内容。'],
      ['SNavigationMenuLink.active', 'boolean', '标记指向当前页面的链接。'],
      ['navigationMenuTriggerStyle()', 'string', '返回触发器的样式类，可用于与下拉菜单并排的直接链接。'],
    ],
  },
  pagination: {
    exportName: 'SPagination', label: '分页',
    description: '根据总条数和每页数量计算页码，用前后翻页按钮或页码定位结果。',
    api: [
      ['SPagination.#page / #prev / #next', 'slot', '自动生成页码和翻页按钮。#page 接收 page 与 active，翻页插槽接收当前页和总页数。'],
      ['SPagination.total', 'number', '列表的数据总条数。'],
      ['SPagination.itemsPerPage', 'number', '每页的数据条数，由调用方提供。'],
      ['SPagination.page', 'number', '支持 v-model:page，页码从 1 开始。'],
      ['SPaginationContent.#default', '{ items }', '提供页码和省略号，可按 item.type 分别渲染。'],
      ['SPaginationItem.isActive', 'boolean', '为当前页设置选中样式，一般与绑定的页码比较。'],
    ],
    note: '分页组件负责页码状态。数据切片或新的网络请求由应用根据当前页处理。',
  },
  sidebar: {
    exportName: 'SSidebar', label: '侧边栏',
    description: '用分组和菜单组织工作区导航，可配置桌面端的展开形式和活动项目。',
    api: [
      ['SSidebar.#header / #content / #footer', 'slot', '在固定、桌面和移动端使用同一套布局。分组支持 #label、#action，菜单项支持 #badge、#action。'],
      ['SSidebarProvider.open', 'boolean', '通过 v-model:open 同步桌面侧栏的展开状态。'],
      ['SSidebar.collapsible', '"offcanvas" | "icon" | "none"', '依次对应移出屏幕、收缩为图标、保持展开。默认 offcanvas。'],
      ['SSidebar.side', '"left" | "right"', '指定侧栏所在边缘，默认 left。'],
      ['SSidebarMenuButton.isActive', 'boolean', '高亮当前页面对应的菜单按钮。'],
      ['useSidebar()', '组合函数', '在 SSidebarProvider 后代中读取状态，或调用 toggleSidebar() 切换侧栏。'],
    ],
  },
  stepper: {
    exportName: 'SStepper', label: '步骤条',
    description: '呈现流程的当前步骤，并按业务规则允许用户回到或跳到其他步骤。',
    api: [
      ['SStepper.modelValue', 'number', '当前步骤编号，支持 v-model。初始步骤的默认编号为 1。'],
      ['SStepper.linear', 'boolean', '默认开启，关闭后可直接选择后续步骤。'],
      ['SStepperItem.step', 'number', '步骤的必填编号，应在同一流程中保持唯一。'],
      ['SStepperItem.#default', '{ state }', '状态为 inactive、active 或 completed，可用来定制指示器。'],
    ],
  },
  tabs: {
    exportName: 'STabs', label: '选项卡',
    description: '在同一区域内切换相关内容，每个标签关联一个内容面板。',
    api: [
      ['STabs.modelValue', 'string | number', '使用 v-model 同步活动标签，也可以用 defaultValue 设置初始标签。'],
      ['STabsTrigger.value / STabsContent.value', 'string | number', '使用相同的值关联标签按钮与内容面板。'],
      ['STabs.activationMode', '"automatic" | "manual"', '默认跟随键盘焦点激活，manual 模式下按回车或空格确认。'],
      ['STabs.orientation', '"horizontal" | "vertical"', '设置排列方向及对应的键盘方向键，默认 horizontal。'],
    ],
  },
  alert: {
    exportName: 'SAlert', label: '提示框',
    description: '在页面中就地呈现需要留意的状态和说明，例如编辑权限或归档结果。',
    api: [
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
      ['SAlertDialog.open', 'boolean', '通过 v-model:open 控制确认框。'],
      ['SAlertDialogTrigger.asChild', 'boolean', '将打开行为合并到插槽内的按钮。'],
      ['SAlertDialogAction.@click', '事件', '执行确认操作，确认按钮会关闭对话框。'],
      ['SAlertDialogCancel', '默认插槽', '渲染取消按钮，打开对话框时默认接收焦点。'],
    ],
  },
  dialog: {
    exportName: 'SDialog', label: '对话框',
    description: '在当前页面上方完成独立任务，例如填写表单、重命名或编辑设置。',
    api: [
      ['SDialog.open', 'boolean', '使用 v-model:open 同步弹层状态，常在保存成功后设为 false。'],
      ['SDialog.modal', 'boolean', '默认开启，打开时将交互和焦点限制在模态对话框中。'],
      ['SDialogContent.showCloseButton', 'boolean', '是否显示内容区自带的关闭按钮，默认 true。'],
      ['SDialogClose.asChild', 'boolean', '将关闭行为合并到插槽内的单个按钮。'],
    ],
    note: 'SDialogTitle 和 SDialogDescription 分别为对话框提供可访问名称和说明。',
  },
  drawer: {
    exportName: 'SDrawer', label: '抽屉',
    description: '从屏幕边缘展开操作面板，可通过拖动或关闭按钮收起。',
    api: [
      ['SDrawer.#trigger / #title / #description / #footer', '{ open, close }', '触发器插槽接收一个按钮或链接，默认插槽放正文。可通过 content-props 定制面板，并在页脚调用 close()。'],
      ['SDrawer.open', 'boolean', '使用 v-model:open 读取或设置抽屉状态。'],
      ['SDrawer.swipeDirection', '"up" | "down" | "left" | "right"', '关闭时的滑动方向。默认 down，对应从底边展开。'],
      ['SDrawer.snapPoints', '(number | string)[]', '定义可停留的位置，支持比例、像素值或 CSS 长度字符串。'],
      ['SDrawerClose.asChild', 'boolean', '让插槽按钮执行关闭行为。'],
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
      ['SHoverCardContent.sideOffset', 'number', '与触发器的间隔，默认 4 像素。'],
    ],
  },
  popover: {
    exportName: 'SPopover', label: '弹出面板',
    description: '在触发器旁展示轻量设置或额外信息，用户可以在浮层内完成操作。',
    api: [
      ['SPopover.#trigger / #content', '作用域插槽', '用 #trigger 放单个可交互元素，正文可以用默认插槽、#content 或 content 属性。content-props 传给内容部件。'],
      ['SPopover.open', 'boolean', '使用 v-model:open 控制显示和关闭。'],
      ['SPopoverTrigger.asChild', 'boolean', '让插槽内的单个元素充当触发器。'],
      ['SPopoverContent.align', '"start" | "center" | "end"', '沿触发器对齐，默认 center。'],
      ['SPopoverContent.sideOffset', 'number', '面板与触发器之间的像素间隔，默认 4。'],
    ],
  },
  sheet: {
    exportName: 'SSheet', label: '侧滑面板',
    description: '从页面边缘打开一块工作区，适合查看详情、勾选清单或编辑较长表单。',
    api: [
      ['SSheet.#trigger / #title / #description / #footer', '{ open, close }', '触发器插槽接收一个按钮或链接，默认插槽放正文。可通过 content-props 定制面板，并在页脚调用 close()。'],
      ['SSheet.open', 'boolean', '使用 v-model:open 控制面板状态。'],
      ['SSheetContent.side', '"top" | "right" | "bottom" | "left"', '设置展开边缘，默认 right。'],
      ['SSheetTitle / SSheetDescription', '默认插槽', '给面板提供可访问名称与说明。'],
      ['SSheetClose.asChild', 'boolean', '将关闭行为合并到已有按钮上。'],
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
      ['STooltipTrigger.asChild', 'boolean', '让已有的按钮或链接作为提示的触发器。'],
      ['STooltipContent.side', '"top" | "right" | "bottom" | "left"', '指定提示相对触发器的首选方向。'],
      ['STooltipContent.sideOffset', 'number', '提示与触发器的像素间隔，默认 4。'],
    ],
    note: '图标按钮应拥有自己的可访问名称。STooltip 适合补充操作细节。',
  },
  toast: {
    exportName: 'SToast', label: '旧版轻提示',
    description: '为沿用旧版 shadcn-vue SToast API 的界面提供短暂的操作反馈。',
    api: [
      ['SToastToaster', '组件', '挂载通知提供者、视口和当前消息。'],
      ['useToast().toast(options)', '函数', '发送消息，支持 title、description、duration 和 variant 等选项。'],
      ['options.variant', '"default" | "destructive"', '设置消息样式。'],
      ['useToast().dismiss(id?)', '函数', '传入字符串 ID 关闭指定消息，省略 ID 则关闭当前消息。'],
    ],
    note: '示例从 @icecreamqaq/shadcn/toast 导入旧版 SToastToaster。根入口提供的同名组件属于 Sonner。',
  },
  accordion: {
    exportName: 'SAccordion', label: '手风琴',
    description: '把相关内容分为带标题的折叠项，用于常见问题或分组说明。',
    api: [
      ['SAccordion.type', '"single" | "multiple"', '选择同时允许展开一个或多个项目。'],
      ['SAccordion.modelValue', 'string | string[]', '使用 v-model 同步展开项，multiple 模式对应数组。'],
      ['SAccordion.collapsible', 'boolean', '允许单选模式下关闭已展开的最后一项，默认 false。'],
      ['SAccordionItem.value', 'string', '每个条目在当前组内的唯一标识。'],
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
      ['SCollapsibleContent', '默认插槽', '承载展开时显示的内容。'],
    ],
  },
  resizable: {
    exportName: 'SResizablePanelGroup', label: '可调尺寸面板',
    description: '通过拖动分隔柄或键盘操作，在并排的面板之间重新分配空间。',
    api: [
      ['SResizablePanelGroup.direction', '"horizontal" | "vertical"', '指定面板的排列与调整方向。'],
      ['SResizablePanel.defaultSize / minSize', 'number', '设置初始和最小尺寸，默认以整个分组的百分比计算。'],
      ['SResizableHandle.withHandle', 'boolean', '显示可以抓取的手柄图标。'],
      ['SResizablePanelGroup.@layout', '(sizes: number[]) => void', '布局变化时接收各面板的尺寸数组。'],
    ],
  },
  'scroll-area': {
    exportName: 'SScrollArea', label: '滚动区域',
    description: '在尺寸受限的区域里浏览溢出内容，并控制滚动条的显示时机。',
    api: [
      ['SScrollArea.type', '"auto" | "always" | "scroll" | "hover" | "glimpse"', '控制滚动条何时可见，默认 hover。'],
      ['SScrollArea.scrollHideDelay', 'number', 'hover 或 scroll 模式下，停止交互后隐藏滚动条的延迟，默认 600 毫秒。'],
      ['SScrollBar.orientation', '"horizontal" | "vertical"', '选择滚动方向，SScrollArea 已内置一条纵向滚动条。'],
    ],
    note: '为滚动区域设置明确的高度，超出视口的内容才会产生纵向滚动。',
  },
} satisfies Record<string, ComponentDoc>
