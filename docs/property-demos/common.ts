import { choose, compare as c, flag, expr, options, type PropertyDemo, type Recipes } from "./schema"

const words = (title: string, help: string, a: string, b: string) => c(title, help, a, b)
const actionButtons = {
  imports:['import { SButton as ActionButton } from "@icecreamqaq/shadcn/button"'],
  state:{lastAction:"''"},
  locals:{actionButton:"(label, selected, choose) => h(ActionButton, {key:label, type:'button', size:'sm', variant:'outline', disabled:selected===label, onClick:()=>choose(label)}, () => selected===label ? '已'+label : label)"},
}
export const common: Recipes = {
  class: c("自定义样式", "切换到描边样式，观察虚线作用于哪个元素。弹层或菜单中的部件需要先打开。", expr("普通样式", "undefined"), expr("虚线描边", "'prop-example-outline'")),
  as: c("根元素", "切换渲染标签，查看浏览器中的实际元素。交互控件更换标签时应保留键盘操作和可访问名称。", expr("组件默认", "undefined"), "section", { observe: { tag: true } }),
  asChild: flag("委托根元素", "开启后，底层 Primitive 将属性和交互交给第一个可渲染子节点。检查实际元素，留意嵌套结构的变化。", { observe: { tag: true } }),
  disabled: flag("禁用操作", "分别尝试点击和键盘操作。禁用时控件阻止用户修改当前状态。"),
  readonly: flag("只读", "尝试编辑或选择新值。只读配置保留当前内容，允许阅读。"),
  required: flag("必填校验", "先清空选择或输入，再点“检查表单”。浏览器会报告字段是否满足必填约束。", { form: true }),
  name: c("表单字段名", "填写或选择一个值，点击“检查表单”。对比 FormData 中用于提交该值的字段名。", "project", "review", { form: true }),
  id: c("元素标识", "切换标识后查看实际 DOM。关联标签或定位元素时需要使用同一个 id。", "prop-example-project", "prop-example-review", { observe: { attribute: "id" } }),
  dir: c("阅读方向", "对比从左到右、从右到左的排列或对齐方式。支持方向导航的控件也按相应方向处理按键。", "ltr", "rtl"),
  orientation: c("排列方向", "切换横向与纵向，对比部件的排列方向。可用方向键的部件还会使用对应轴。", "horizontal", "vertical"),
  rovingFocus: flag("组内焦点", "用 Tab 进入第一项，再按方向键。开启后方向键在组内移动焦点，空格激活当前项。"),
  loop: flag("循环键盘导航", "聚焦最后一项并继续按前进方向键，对比焦点是否回到第一项。"),
  open: c("控制展开状态", "切换两种起始状态，再用触发器或关闭操作改变展开状态。绑定值记录当前状态。", false, true, { model: true }),
  defaultOpen: c("初始展开状态", "切换配置会重新创建示例。观察首次出现时的展开状态，再自行打开或收起。", false, true),
  modal: flag("模态交互", "打开浮层后，按 Tab 或尝试点击背景计数按钮。模态模式会将焦点和操作限制在浮层内。",{
    template:'<div style="display:flex;gap:.5rem;align-items:center"><s-button variant="outline" @click="hits++">背景计数 {{ hits }}</s-button><TARGET ATTRS><template #trigger><s-button>查看详情</s-button></template></TARGET></div>',
    state:{hits:"0"},hint:"",
  }),
  unmountOnHide: flag("隐藏时卸载", "打开内容后关闭。开启时隐藏的内容会卸载，关闭时可保留已挂载的内容。可在元素面板检查。"),
  forceMount: flag("保持挂载", "切换到其他项或关闭内容，再检查内容节点是否仍然存在。此属性影响挂载生命周期。"),
  label: words("标签文字", "比较同一项显示的名称。选择标识仍由 value 决定。", "项目资料", "发布清单"),
  title: words("标题内容", "比较内容区首行的标题，正文和辅助说明保留原来的位置。", "设计评审", "发布验收"),
  description: words("辅助说明", "切换后阅读标题下面的说明文字。", "请核对内容。", "提交前请补充版本号和负责人。"),
  content: words("正文内容", "查看面板或条目的主体，比较两份正文。", "本周准备设计稿。", "下周进入验收阶段。"),
  header: words("头部区域", "对比主体之前的头部内容。", "团队动态", "本周更新"),
  footer: choose("页脚内容", "比较只显示正文、在底部显示保存状态，以及补充审核信息时的布局。", [
    expr("无页脚","undefined"),"已保存",expr("审核信息","h('small','林舟审核 · 周五交付')"),
  ]),
  action: c("操作内容", "点击操作按钮，可以看到已确认或已归档的状态。","确认","归档",{
    ...actionButtons,binding:"actionButton(setting, lastAction, label => lastAction = label)",
  }),
  actions: c("操作区", "比较单个操作和多个操作的排列。点击后，按钮会显示本次操作的结果。",expr("单个操作","['确认']"),expr("两个操作","['保存','归档']"),{
    ...actionButtons,
    locals:{...actionButtons.locals,renderActions:"(labels, selected, choose) => h('div', {style:'display:flex;flex-wrap:wrap;gap:.5rem'}, labels.map(label => actionButton(label,selected,choose)))"},
    binding:"renderActions(setting, lastAction, label => lastAction = label)",
  }),
  icon: choose("图标内容", "图标显示在文字左侧。选择「无图标」可查看标题和说明如何对齐到内容边缘。", [
    expr("星形", "h('span', {'aria-hidden':'true'}, '★')"), expr("完成", "h('span', {'aria-hidden':'true'}, '✓')"), expr("无图标", "undefined"),
  ]),
  placeholder: words("空值提示", "清空输入或选择后，查看控件提示用户填写的内容。", "请选择", "输入名称或选择项目"),
  ariaLabel: c("可访问名称", "切换供辅助技术识别控件的名称。读数显示实际渲染的 aria-label。", "项目状态", "发布流程状态", { observe: { attribute: "aria-label" } }),
  options: c("选项数据", "打开或操作列表，比较可选项的内容和数量。", options.slice(0, 2), options),
  renderLabel: c("自定义标签渲染", "比较普通标签与带序号标记的粗体标签。回调收到当前数据项。", expr("原始标签", "undefined"), expr("强调标签", "({item}) => h('strong', '● ' + (item.label ?? item.title))")),
  renderOption: c("选项渲染", "打开选项列表，观察渲染函数如何改变每一行的内容。", expr("默认行", "undefined"), expr("强调行", "({option}) => h('strong', '● ' + option.label)")),
  textValue: c("检索文字", "文字搜索使用此值定位条目，可输入英文别名来找到中文标签。", "草稿", "draft"),
  contentProps: c("内容区属性", "打开内容区，切换配置比较边框和内边距。属性直接传给内容组件。", {}, { style: "padding:20px;border:2px dashed #3978be" }),
  inputProps: c("输入元素属性", "对比输入框中的提示，尝试继续输入超过四个字符。", { placeholder: "写点什么" }, { placeholder: "最多四字", maxlength: 4 }),
  triggerLabel: words("触发器文字", "比较打开操作菜单的触发区域上显示的文字。", "操作", "项目操作"),
  expandedKeys: c("控制展开项", "对比收起和展开“项目”分支。点击分支可更新绑定的键数组。", [], ["project"], { model: true }),
  defaultExpandedKeys: c("初始展开项", "重新挂载时会用这组键展开分支，此后仍可手动折叠。", [], ["project"]),
  checked: c("控制勾选状态", "比较未勾选和已勾选，点击后观察绑定值与勾选标记同步变化。", false, true, { model: true }),
  defaultChecked: flag("初始勾选", "比较新创建条目的初始勾选状态，再点击条目改变选择。"),
  textAlign: c("输入对齐", "在验证码输入区点击开始编辑。该属性设置原生输入层的文字对齐，显示格仍按原顺序排列。", "left", "right", { observe: { selector: "input", property: "computed:textAlign" } }),
  groups: choose("验证码分组", "同一个六位验证码可以连排，也可以分成两组或三组。输入时焦点会自动跨过分隔线。", [
    expr("连续 6 位","[6]"),expr("3 + 3","[3,3]"),expr("2 + 2 + 2","[2,2,2]"),
  ],{attrs:{maxlength:"6",defaultValue:"'042768'"}}),
  mask: flag("遮挡输入", "输入 0427。开启后已填写的位置显示圆点，原始输入值保留前导零。"),
  separator: c("分隔符", "观察相邻内容之间的分隔标记。", "·", "+"),
  max: c("最大值", "逐步增加数值，比较可达到的上限。", 5, 10),
  min: c("最小值", "逐步减小数值，比较可达到的下限。", 0, 2),
  step: choose("步长", "聚焦控件后按一次方向键，观察每次增加或减少的数值。", [1, 5, 10]),
  multiple: flag("允许多选", "连续选择两项，比较第一项是否仍被选中。"),
  by: c("选项比较规则", "两个对象的 id 相同但显示名不同。按 id 比较时可以匹配列表中的同一条记录。", expr("完全比较", "(a,b) => a === b"), expr("按 id", "'id'"), { attrs: { options: "[{value:{id:1,name:'新版本'},label:'当前版本'},{value:{id:2},label:'草稿'}]", defaultValue: "{id:1,name:'旧版本'}" } }),
  highlightOnHover: flag("指针高亮", "先用方向键定位第一项，再把指针移到另一项，观察高亮位置是否跟随。"),
  search: c("控制搜索词", "切换预填搜索词后继续输入，列表会按照当前绑定值筛选。", "", "审核", { model: true }),
  defaultSearch: c("初始搜索词", "打开列表查看初次筛选结果，然后清空输入查看全部选项。", "", "审核"),
  locale: c("本地化格式", "比较同一数值或日期在两种语言环境中的显示。", "zh-CN", "en-US"),
  closeDelay: c("延迟关闭", "移出触发器后计时，比较内容消失的时机。", 0, 900),
  openDelay: c("延迟打开", "持续悬停触发器，比较何时出现内容。", 0, 900),
  delayDuration: c("首次展开延迟", "从组件外部移入触发器并停留，比较内容首次出现的时间。", 0, 900),
  skipDelayDuration: c("连续打开的宽限期", "先打开一项，移出后迅速移到相邻触发器，比较第二项是否跳过首次等待。", 0, 1500),
  duration: c("显示时间", "触发一条通知并移开指针，比较它在屏幕上停留的时间。", expr("1 秒", "1000"), expr("6 秒", "6000")),
  previousLabel: words("上一步的名称", "向前移动一项后，查看返回按钮的文字或可访问名称。", "返回", "上一项"),
  nextLabel: words("下一步的名称", "查看向后移动的按钮文字或可访问名称。", "继续", "下一项"),
  media: c("媒体区域", "比较文件信息旁的媒体标记。", expr("文件", "h('span', 'PDF')"), expr("表格", "h('strong', 'CSV')")),
  mediaVariant: c("媒体外观", "比较同一个媒体元素在图标与图片容器中的布局。", "icon", "image", { attrs: { media: "h('span', '▧')" } }),
  align: c("消息对齐", "观察内容靠近容器的起始端还是末端。", "start", "end"),
  href: c("链接目标", "悬停链接可查看地址，点击会移动到当前文档的相应章节。", "#example", "#property-examples"),
  defaultSort: c("初始排序", "表格首次显示时，按工单数升序或降序排列。点击表头还可继续调整。", { key: "count", order: "asc" }, { key: "count", order: "desc" }),
  empty: c("空数据提示", "表格没有数据时显示指定的空状态内容。", "暂无成员", "此团队尚未添加成员", { attrs: { data: "[]" } }),
  caption: words("表格标题", "比较表格 caption 中的文字。", "本周成员", "本月成员"),
  data: c("表格数据", "查看行数和单元格内容随数组改变。", [{ id: 1, name: "林舟", count: 8 }], [{ id: 1, name: "林舟", count: 8 }, { id: 2, name: "陈夏", count: 3 }]),
  columns: c("列配置", "比较表头及每行展示的字段。", [{ prop: "name", label: "成员" }], [{ prop: "name", label: "成员" }, { prop: "count", label: "工单数" }]),
  rowKey: c("行标识", "倒转行顺序后，已输入的行内备注应跟随成员。字段名和函数都可提供稳定的行标识。", "id", expr("取成员名", "row => row.name"), { template: '<div><s-button @click="rows = [...rows].reverse()">倒转顺序</s-button><TARGET ATTRS><template #cell="{row,value,column}"><input v-if="column.prop === \'name\'" :placeholder="row.name" aria-label="行内备注" /><span v-else>{{ value }}</span></template></TARGET></div>', state: { rows: JSON.stringify([{ id: 1, name: "林舟", count: 8 }, { id: 2, name: "陈夏", count: 3 }]) } }),
  cellSpan: choose("合并单元格", "比较跨列和跨行时的表格结构。合并区域的起始格指定跨度，被覆盖的格子返回对应的零跨度。", [
    expr("逐格显示","undefined"),expr("合并首行","({rowIndex,column}) => rowIndex === 0 ? {colspan:column.prop === 'name' ? 2 : 0} : {}"),
    expr("首列跨两行","({rowIndex,column}) => column.prop === 'name' ? {rowspan:rowIndex === 0 ? 2 : 0} : {}"),
  ]),
  sort: choose("表格排序", "点击「工单数」表头可以继续排序。下方显示表格回传的排序字段和顺序。", [
    expr("原始顺序","null"),expr("工单数升序","{key:'count',order:'asc'}"),expr("工单数降序","{key:'count',order:'desc'}"),
  ], { model: true }),
  details: words("展开详情", "点击记录标题，比较展开后读到的说明。", "已核对文档索引。", "索引与页面示例均已核对。"),
}

export function enumDemo(type: string, name: string): PropertyDemo | undefined {
  if (name !== "size" && name !== "variant") return
  const values = [...type.matchAll(/"([^"]+)"/g)].map(match => match[1])
  if (values.length < 2) return
  const order = name === "size" ? ["default","xs","sm","lg","icon","icon-xs","icon-sm","icon-lg"] :
    ["default","secondary","outline","ghost","link","destructive","muted","tinted","h1","h2","h3","h4","p","lead","large","small","blockquote","code","list","table"]
  const sorted = [...new Set([...order.filter(value => values.includes(value)), ...values])]
  return choose(name === "size" ? "尺寸" : "外观样式", name === "size" ? "切换尺寸，比较控件的高度、内边距和图标空间。" : "切换取值，比较文字、背景和边框的变化。", sorted)
}

export const placementDemo = choose("弹出方向", "先选方向，再触发浮层。左右展开时，按钮靠向预览区另一边，给浮层留出阅读空间。空间不足时浮层会自动避让。",
  ["top","right","bottom","left"].map(side => expr(side, JSON.stringify({side, collisionPadding:8,
    style:{maxWidth:"min(calc(100vw - 1rem), var(--reka-popper-available-width))"}}))), {
    template:'<div style="width:100%;display:flex" :style="{justifyContent: setting.side === \'right\' ? \'flex-start\' : setting.side === \'left\' ? \'flex-end\' : \'center\'}"><TARGET ATTRS><template #trigger><s-button variant="outline">查看详情</s-button></template></TARGET></div>',
    attrs:{triggerLabel:null},hint:"点击菜单或气泡按钮，资料卡与文字提示也可用悬停触发。",
  })
