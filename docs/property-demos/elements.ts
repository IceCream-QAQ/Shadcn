import { compare, flag, type PropertyDemo } from "./schema"

// Some shadcn wrappers build their own trigger or content. Only the leaf
// controls listed here take the user's default slot as the delegation target.
const children: Record<string, [string,string,string?]> = {
  SProgress: ['<div style="width:16rem"><s-progress ATTRS aria-label="校对进度"><section /></s-progress></div>', "开启后由插槽中的 section 承接进度条角色和填充。关闭时使用内置轨道。", "[role=progressbar]"],
  SButton: ['<s-button ATTRS><a v-if="setting" href="#example">查看文档</a><span v-else>查看文档</span></s-button>', "关闭时根元素是 button，开启后成为插槽内的链接。", "[data-slot=button]"],
  SBadge: ['<s-badge ATTRS><a href="#example">审核中</a></s-badge>', "开启后徽章样式与链接落到同一个 a 元素。", "[data-slot=badge]"],
  SToggle: ['<s-toggle ATTRS><button v-if="setting" type="button">加粗</button><span v-else>加粗</span></s-toggle>', "开启后自定义按钮本身接收 aria-pressed；点击仍可切换。", "[data-slot=toggle]"],
  SLabel: ['<s-label ATTRS><label v-if="setting" for="prop-title">项目名称</label><span v-else>项目名称</span></s-label><s-input id="prop-title" />', "点击标签，比较组件自己的 label 与插槽交给它的 label。", "[data-slot=label]"],
  SRadioButton: ['<s-radio-group><s-radio-button ATTRS><button v-if="setting" type="button">日报</button><span v-else>日报</span></s-radio-button></s-radio-group>', "自定义按钮接收 radio 的角色、键盘操作与选中状态。", "[role=radio]"],
  SCheckboxButton: ['<s-checkbox-group><s-checkbox-button ATTRS><button v-if="setting" type="button">姓名</button><span v-else>姓名</span></s-checkbox-button></s-checkbox-group>', "点击“姓名”，观察自定义按钮仍使用 checkbox 角色并可以取消勾选。", "[role=checkbox]"],
  SToggleGroupItem: ['<s-toggle-group type="single"><s-toggle-group-item ATTRS><button v-if="setting" type="button">周一</button><span v-else>周一</span></s-toggle-group-item></s-toggle-group>', "开启后插槽按钮接收条目的按下状态和焦点行为。", "[data-slot=toggle-group-item]"],
  SBreadcrumbItem: ['<s-breadcrumb><s-breadcrumb-item ATTRS><a v-if="setting" href="#example">项目</a><span v-else>项目</span></s-breadcrumb-item></s-breadcrumb>', "比较组件生成的链接与由插槽提供的链接。", "[data-slot=breadcrumb-link]"],
  SItem: ['<s-item ATTRS><article>项目周报</article></s-item>', "开启后样式交给 article。自定义内容由这个节点组织。", "[data-slot=item]"],
  SMessage: ['<s-message ATTRS><article>评审已通过。</article></s-message>', "开启后直接使用插槽中的 article，消息内部的默认布局随之替换。", "[data-slot=message]"],
  SBubble: ['<s-bubble ATTRS><p>今天可以开始评审了。</p></s-bubble>', "对比组件自己的气泡外层和承接样式的 p 节点。", "[data-slot=bubble]"],
  SMarker: ['<s-marker ATTRS><time>今天</time></s-marker>', "开启后日期元素承接标记样式。", "[data-slot=marker]"],
  SRadioGroup: ['<s-radio-group ATTRS><fieldset><legend>摘要频率</legend><s-radio-button value="daily">日报</s-radio-button><s-radio-button value="weekly">周报</s-radio-button></fieldset></s-radio-group>', "开启后 fieldset 自身成为 radiogroup，两个子项继续互斥选择。", "[role=radiogroup]"],
  SCheckboxGroup: ['<s-checkbox-group ATTRS><fieldset><legend>接收通知</legend><s-checkbox value="mail" label="邮件" /><s-checkbox value="app" label="站内信" /></fieldset></s-checkbox-group>', "开启后 fieldset 自身承接组属性，复选框仍使用同一个数组。", "[role=group]"],
  SToggleGroup: ['<s-toggle-group ATTRS><section><s-toggle-group-item value="draft" label="草稿" /><s-toggle-group-item value="review" label="审核" /></section></s-toggle-group>', "比较组属性落在默认 div 或自定义 section。", "[data-slot=toggle-group]"],
  SCodeBlockCopyButton: ['<s-code-block-copy-button ATTRS><button v-if="setting" type="button">复制命令</button><span v-else>复制命令</span></s-code-block-copy-button>', "自定义按钮接收复制事件。点击后可以粘贴命令。", "[data-slot=code-block-copy-button]"],
  SCommandItem: ['<s-command :auto-focus="false"><s-command-item ATTRS><div>我的草稿</div></s-command-item></s-command>', "开启后命令项样式及 option 角色交给内容节点。", "[role=option]"],
}
const internal: Record<string,string> = {
  SSwitch:"开关内部的滑块是根 Primitive 的子节点。普通标签插槽用于开关文字；比较开关的实际根标签。",
  SCheckbox:"此组件把复选指示器和右侧标签分别管理。asChild 传给内部 Primitive，默认插槽仍然是标签。",
  SRadioGroupItem:"默认插槽用于单选标签；asChild 作用于圆形控件内部。比较真实的 radio 元素。",
  SCombobox:"组合框自带触发器和搜索面板。委托作用在底层根节点上，默认插槽仍然用于 Option 声明。",
  SCommandDialog:"此属性传给弹窗中的 Command，打开弹窗后比较命令列表的实际根节点。",
  SCommand:"命令面板自动创建搜索框和列表，委托作用于内部第一个子节点。",
  SCommandGroup:"组标题和选项在 ListboxGroup 内生成；开启后组属性交给第一个渲染节点。",
  SAccordion:"折叠组负责生成条目。开启后组属性交给生成的首个条目。",
  SAccordionItem:"条目自动生成标题和面板。观察委托后承接条目属性的标题节点。",
  SCalendar:"日历内部创建表头和网格；切换后检查承接日历属性的节点。",
  SRangeCalendar:"范围日历生成日期导航和网格，委托改变承接根属性的内部节点。",
  STabs:"标签组自动创建标签栏和面板。开启后根属性会交给生成的第一个节点。",
  SSeparator:"分隔线组件没有提供子节点插槽。开启 asChild 后没有元素可承接分隔线，常规分隔请使用默认配置。",
  SNumberField:"数值框内置输入和增减按钮；比较承接组属性的内层节点。",
  STagsInput:"根内包含标签和编辑框；开启后根属性交给首个渲染的标签或输入。", SPinInput:"对比 PIN 根节点和承接属性的内部字符分组。",
  SPagination:"分页自动创建导航内容，委托时由该内容元素承接导航角色。",
  SNavigationMenu:"开启后导航根属性交给内部的菜单列表。",
  SStepper:"步骤组负责创建步骤项，根属性可委托到生成的第一个步骤。",
  SStepperItem:"开启后比较承接步骤属性的内部触发按钮。",
  SScrollArea:"滚动容器自动创建视口，委托作用于内部视口结构。",
  SToast:"通知自动创建内容容器和关闭按钮，委托时内容容器承接根属性。",
  SResizablePanelGroup:"面板组会自动生成手柄。委托改变承接组属性的首个渲染节点。", SResizablePanel:"开启后内容 div 承接面板尺寸与分隔布局。",
  SResizableHandle:"握柄是内部生成的子节点。切换后检查 separator 所在的节点。",
  SCollapsible:"折叠面板生成触发器和内容区；委托时第一项承接外层属性。",
  SAspectRatio:"对比默认比例层与承接其属性的封面 div。",
}
const selectors:Record<string,string>={SRadioGroupItem:"[role=radio]",SCheckbox:"[role=checkbox]",SSwitch:"[role=switch]",SCalendar:"[data-slot=calendar]",SRangeCalendar:"[data-slot=range-calendar]",SPagination:"[data-slot=pagination]"}
export function elementRecipe(owner:string,name:string): PropertyDemo|undefined {
  if (name==="as" && children[owner]?.[2]) return cAs(owner)
  if (name!=="asChild") return
  const leaf=children[owner]
  if (leaf) return flag("委托给子元素",leaf[1],{template:leaf[0],observe:{tag:true,selector:leaf[2]}})
  if (internal[owner]) return flag("委托内部根节点",internal[owner],{observe:{tag:true,selector:selectors[owner]}})
}
function cAs(owner:string) {
  return compare("元素标签","比较承接组件属性的原生元素。读数显示实际标签，选择标签时需同时考虑键盘语义。",undefined,"span",{observe:{tag:true,selector:children[owner][2]}})
}
