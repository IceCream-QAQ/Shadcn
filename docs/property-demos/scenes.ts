import { scene, options, records, type Scene } from "./schema"

const s = scene
const list = { choices: JSON.stringify(options) }
const panels = { entries: JSON.stringify([
  { value:"draft", label:"草稿", content:"待编辑的草稿" },
  { value:"review", label:"审核中", content:"等待审核的文档" },
  { value:"done", label:"已完成", content:"已归档的文档" },
]) }
const menu = { entries: JSON.stringify([{ key: "project", label: "项目", children: [{ key: "draft", label: "草稿" }, { key: "review", label: "审核" }] }, { key: "files", label: "文件" }]) }
const columns = { rows: JSON.stringify(records), columns: JSON.stringify([{ prop: "name", label: "成员", sortable: true }, { prop: "count", label: "工单数", sortable: true }]) }
const questions = { questions: JSON.stringify([{ name: "notice", title: "通知渠道", choices: [{ value: "邮件", label: "邮件" }, { value: "站内信", label: "站内信" }] }, { name: "note", title: "补充说明", inputProps: { placeholder: "填写备注" } }]) }
const steps = { steps: JSON.stringify([{ step: 1, label: "草稿" }, { step: 2, label: "审核" }, { step: 3, label: "发布" }]) }
const sideItems = { entries: JSON.stringify([{ key: "project", label: "项目", children: [{ key: "draft", label: "草稿" }, { key: "review", label: "审核" }] }, { key: "files", label: "文件" }]) }
const summary = '<s-button type="submit" variant="outline">校验并提交</s-button><output>{{ result }}</output>'
const trigger = '<template #trigger><s-button variant="outline">查看详情</s-button></template>'
const frame = (body: string) => '<div style="width:min(100%,24rem)">' + body + '</div>'
const sidebar = (body: string) => '<div style="width:min(100%,38rem);height:11rem;transform:translateZ(0);overflow:hidden;border:1px solid var(--sv-border);border-radius:var(--sv-radius)"><s-sidebar-provider class="sv:min-h-0" style="height:100%;--sv-sidebar-width:9rem">' +
  body + '<template #main><div style="display:flex;align-items:center;gap:.5rem;padding:.5rem"><s-sidebar-trigger aria-label="折叠导航" /><span>项目工作区</span></div></template></s-sidebar-provider></div>'
const question = (body: string) => '<s-questionnaire next-label="继续" previous-label="返回" skip-label="跳过" submit-label="提交" @submit.prevent>' + body + '<s-questionnaire-item name="note" title="补充说明" /></s-questionnaire>'
const questionItem = (body: string) => question('<s-questionnaire-item name="notice" title="通知渠道">' + body + '</s-questionnaire-item>')
const actions = (body: string) => '<s-dropdown-menu trigger-label="项目操作">' + body + '</s-dropdown-menu>'
const panelBody = '<div style="padding:12px">文件目录</div>'
const otherPanel = '<s-resizable-panel><div style="padding:12px">正文</div></s-resizable-panel>'
const resizable = (contents: string) => frame('<div style="height:9rem"><s-resizable-panel-group direction="horizontal">' + contents + '</s-resizable-panel-group></div>')
const threadItems = '<s-message-scroller-item v-for="message in messages" :key="message" :message-id="String(message)" :scroll-anchor="message === 5"><div style="height:2.5rem">项目动态 {{ message }}</div></s-message-scroller-item>'
const thread = '<s-message-scroller ATTRS style="height:8rem">' + threadItems + '</s-message-scroller>'
const threadControls = '<s-button variant="outline" @click="messages = [...messages, messages.at(-1) + 1]">追加动态</s-button> <s-button variant="outline" @click="messages = [messages[0] - 1, ...messages]">加载更早动态</s-button>'
const threadState = { messages: "Array.from({ length: 9 }, (_, i) => i + 1)" }
const scroller = (template: string) => ({ ...s(frame(template + threadControls)), state: threadState })
const overlay = (tag: string, hint = "点击“查看详情”打开内容。") =>
  s('<s-' + tag + ' ATTRS>' + trigger + '</s-' + tag + '>', { content: "'设计评审将在周五进行。'" }, {}, hint)
const form = (body: string) => '<s-form @submit="values => result = JSON.stringify(values)">' + body + summary + '</s-form>'
const choiceItems = '<s-command-item value="draft" label="草稿" /><s-command-item value="review" label="审核中" />'

export const chartImports = ["import VisXyContainer from '@unovis/vue/containers/xy-container'", "import VisGroupedBar from '@unovis/vue/components/grouped-bar'"]
const chartData = { visits: "[{ day: 1, count: 12 }, { day: 2, count: 24 }, { day: 3, count: 18 }]", series: "{ count: { label: '访问量', color: '#3978be' } }" }
const plot = '<vis-grouped-bar :x="row => row.day" :y="row => row.count" color="var(--sv-color-count)" />'
const xy = (inner: string) => '<vis-xy-container :data="visits" :height="150">' + plot + inner + '</vis-xy-container>'
export const crosshairPlot = (inner: string) => frame('<s-chart-container cursor :config="series">' + xy(inner) + '</s-chart-container>')
export const scrollPositionScene = (provider: boolean) => frame((provider ? '<s-message-scroller-provider ATTRS>' : '') +
  '<s-message-scroller ' + (provider ? '' : 'ATTRS') + ' style="height:8rem">' + threadItems +
  '<template #controls="{ scrollToMessage }"><s-button @click="scrollToMessage(\'5\', {align:\'start\',behavior:\'instant\'})">定位第 5 条</s-button></template></s-message-scroller>' +
  (provider ? '</s-message-scroller-provider>' : ''))

export const scenes: Record<string, Scene> = {
  SButton: { ...s('<s-button ATTRS @click="clicks++">保存</s-button><output>已保存 {{ clicks }} 次</output>'), state: { clicks: "0" } },
  SInput: s('<s-input ATTRS />', { placeholder: "'输入项目名称'", "aria-label": "'项目名称'" }),
  STextarea: s('<s-textarea ATTRS />', { placeholder: "'填写评审备注'", "aria-label": "'评审备注'" }),
  SSelect: s('<s-select ATTRS />', { options: "choices", placeholder: "'选择状态'", ariaLabel: "'项目状态'" }, list),
  SOption: s('<s-select aria-label="选择状态" placeholder="选择状态"><s-option ATTRS /><s-option value="review" label="审核中" /></s-select>', { value: "'draft'", label: "'草稿'" }, {}, "打开状态列表查看选项。"),
  SOptionGroup: s('<s-select aria-label="选择状态" placeholder="选择状态"><s-option-group ATTRS><s-option value="draft" label="草稿" /></s-option-group><s-option value="done" label="已完成" /></s-select>', { label: "'进行中'" }, {}, "展开列表，对比组标题和组内选项。"),
  SCombobox: s('<s-combobox ATTRS />', { options: "choices", placeholder: "'查找状态'", ariaLabel: "'项目状态'", searchPlaceholder: "'输入状态名称'" }, list),
  SSwitch: s('<s-switch ATTRS />', { label: "'邮件提醒'" }),
  SCheckbox: s('<s-checkbox ATTRS />', { label: "'同步文件'", value: "'sync'" }),
  SCheckboxButton: s('<s-checkbox-group><s-checkbox-button ATTRS /><s-checkbox-button value="team" label="团队" /></s-checkbox-group>', { label: "'姓名'", value: "'name'" }),
  SCheckboxGroup: s('<s-checkbox-group ATTRS />', { options: "choices", type: "'button'", "aria-label": "'可见状态'" }, list),
  SRadioButton: s('<s-radio-group default-value="review"><s-radio-button ATTRS /><s-radio-button value="review" label="周报" /></s-radio-group>', { value: "'draft'", label: "'日报'" }),
  SRadioGroup: s('<s-radio-group ATTRS />', { options: "choices", type: "'button'", "aria-label": "'当前状态'" }, list),
  SRadioGroupItem: s('<s-radio-group><s-radio-group-item ATTRS /><s-radio-group-item value="review" label="周报" /></s-radio-group>', { value: "'draft'", label: "'日报'" }),
  SSlider: s(frame('<s-slider ATTRS />'), { defaultValue: "[30]", "aria-label": "'音量'" }),
  SButtonGroup: s('<s-button-group ATTRS aria-label="调整字号"><s-button variant="outline" @click="size -= 1">缩小</s-button><s-button variant="outline" @click="size += 1">放大</s-button></s-button-group><output :style="{fontSize:size + \'px\'}">预览文字</output>'),
  SField: s(frame('<s-field ATTRS><s-input placeholder="项目名称" /></s-field>'), { label: "'项目名称'", description: "'显示在项目列表。'" }),
  SFieldSet: s(frame('<s-field-set ATTRS><s-field label="项目名称"><s-input /></s-field></s-field-set>'), { legend: "'项目资料'" }),
  SForm: { ...s(frame('<s-form ATTRS @submit="values => result = JSON.stringify(values)"><s-form-field name="title" label="工单标题" :rules="v => !!v || \'请填写标题\'" />' + summary + '</s-form>'), {class:"'sv:grid sv:gap-3'"}), state: { result: "''" } },
  SFormField: { ...s(frame(form('<s-form-field ATTRS />')), { name: "'title'", label: "'工单标题'", rules: "v => !!v || '请填写标题'" }), state: { result: "''" } },
  SFormFieldArray: s(frame('<s-form :initial-values="{ editors: [\'林舟\'], readers: [\'陈夏\', \'孟雨\'] }"><s-form-field-array ATTRS v-slot="{ fields, push, remove }"><p v-for="(entry,i) in fields" :key="entry.key">{{ entry.value }} <button type="button" @click="remove(i)">移除</button></p><s-button type="button" @click="push(\'新成员\')">添加</s-button></s-form-field-array></s-form>'), { name: "'editors'" }),
  SInputOtp: s('<s-input-otp ATTRS aria-label="验证码" />', { maxlength: "4" }),
  SLabel: s('<s-label ATTRS>项目名称</s-label><s-input id="prop-project-title" aria-label="项目名称" /><s-input id="prop-project-note" aria-label="项目备注" />', { for: "'prop-project-title'" }),
  SNativeSelect: s('<s-native-select ATTRS aria-label="项目状态" />', { options: "choices" }, list),
  SNumberField: s('<s-number-field ATTRS aria-label="参会人数" />', { defaultValue: "3", locale: "'zh-CN'" }),
  SPinInput: s('<s-pin-input ATTRS aria-label="四位代码" />', { length: "4" }),
  STagsInput: s('<s-tags-input ATTRS />', { defaultValue: "['设计']", inputProps: "{placeholder:'输入标签后按回车','aria-label':'项目标签'}" }),
  SToggle: s('<s-toggle ATTRS aria-label="加粗">加粗</s-toggle>', { variant: "'outline'" }),
  SToggleGroup: s('<s-toggle-group ATTRS aria-label="项目状态" />', { options: "choices", type: "'single'", variant: "'outline'", defaultValue: "'draft'" }, list),
  SToggleGroupItem: s('<s-toggle-group type="multiple"><s-toggle-group-item ATTRS /><s-toggle-group-item label="周二" value="review" /></s-toggle-group>', { value: "'draft'", label: "'周一'", variant: "'outline'" }),
  SCalendar: s('<s-calendar ATTRS />', { locale: "'zh-CN'", defaultPlaceholder: "parseDate('2025-05-15')" }),
  SRangeCalendar: s('<s-range-calendar ATTRS />', { locale: "'zh-CN'", defaultPlaceholder: "parseDate('2025-05-15')" }),
  SDatePicker: s('<s-date-picker ATTRS />', { locale: "'zh-CN'", placeholder: "'选择预约日'" }),
  SChartContainer: { ...s(frame('<s-chart-container ATTRS>' + xy('') + '</s-chart-container>'), { config: "series", legend: "true" }, chartData), imports: chartImports },
  SChartCrosshair: s(crosshairPlot('<s-chart-crosshair ATTRS />'), { x: "row => row.day", y: "row => row.count", circleRadius: "6", color: "'#b44d35'", forceShowAt: "2" }, chartData),
  SChartTooltip: { ...s(frame('<s-chart-container :config="series">' + xy('<s-chart-tooltip ATTRS />') + '</s-chart-container>'), { className:"'property-chart-tip'", triggers: "{ [GroupedBar.selectors.bar]: row => '访问量 ' + row.count }" }, chartData, "将指针停在不同柱条上查看提示，再移开。"), imports: chartImports },
  SChartTooltipContent: s('<s-chart-tooltip-content ATTRS />', { config: "series", payload: "{count:12, previous:8}", x: "2" }, { series: "{ count:{label:'本周',color:'#3978be'}, previous:{label:'上周',color:'#b05836'} }" }),
  SDataTable: s(frame('<s-data-table ATTRS />'), { data: "rows", columns: "columns", rowKey: "'id'" }, columns),
  STable: s(frame('<s-table ATTRS />'), { data: "rows", columns: "columns", rowKey: "'id'" }, columns),
  STableColumn: s(frame('<s-table :data="rows" row-key="id"><s-table-column ATTRS /></s-table>'), { prop: "'name'", label: "'成员'" }, columns),
  SProgress: s(frame('<s-progress ATTRS aria-label="上传进度" />'), { modelValue: "40", max: "100" }),
  SBreadcrumb: s('<s-breadcrumb ATTRS />', { items: "entries" }, { entries: "[{value:'docs',label:'文档',href:'#property-examples'},{value:'current',label:'组件'}]" }),
  SBreadcrumbItem: s('<s-breadcrumb><s-breadcrumb-item href="#property-examples" label="文档" /><s-breadcrumb-item ATTRS /></s-breadcrumb>', { label: "'组件列表'", href: "'#property-examples'" }),
  SCommand: s(frame('<s-command ATTRS />'), { options: "choices", autoFocus: "false", placeholder: "'搜索页面'" }, list),
  SCommandDialog: s('<s-command-dialog ATTRS>' + trigger + '</s-command-dialog>', { options: "choices", title: "'搜索文档'", description: "'输入状态名称'", placeholder: "'搜索页面'" }, list, "点击“查看详情”打开命令列表。"),
  SCommandGroup: s(frame('<s-command :auto-focus="false"><s-command-group ATTRS>' + choiceItems + '</s-command-group></s-command>'), { label: "'文档状态'" }),
  SCommandItem: s(frame('<s-command :auto-focus="false"><s-command-item ATTRS /><s-command-item value="review" label="审核中" /></s-command>'), { value: "'draft'", label: "'草稿'" }),
  SContextMenu: s('<s-context-menu ATTRS />', { options: "entries", triggerLabel: "'右键打开文件操作'" }, menu, "在触发区右键，触屏可长按。"),
  SDropdownMenu: s('<s-dropdown-menu ATTRS />', { options: "entries", triggerLabel: "'项目操作'" }, menu, "点击按钮查看菜单。"),
  SMenu: s('<s-menu ATTRS />', { options: "entries" }, menu),
  SMenuGroup: s(actions('<s-menu-group ATTRS><s-menu-item value="draft" label="草稿" /><s-menu-item value="review" label="审核中" /></s-menu-group>'), { value: "'sort'", type: "'radio-group'", label: "'选择状态'" }, {}, "打开“项目操作”查看分组。"),
  SMenuItem: s(actions('<s-menu-item ATTRS />'), { value: "'draft'", label: "'我的草稿'" }, {}, "打开“项目操作”查看这一项。"),
  SSubMenu: s(actions('<s-sub-menu ATTRS><s-menu-item value="draft" label="我的草稿" /></s-sub-menu>'), { value: "'project'", label: "'项目'" }, {}, "打开“项目操作”，再展开“项目”。"),
  SMenubar: s('<s-menubar ATTRS />', { options: "entries" }, menu),
  SNavigationMenu: s('<s-navigation-menu ATTRS />', { options: "entries" }, { entries: "[{key:'project',label:'项目',children:[{key:'draft',label:'我的草稿',href:'#property-examples'}]},{key:'files',label:'文件',children:[{key:'recent',label:'最近文件',href:'#example'}]}]" }),
  SPagination: s('<s-pagination ATTRS />', { total: "100", itemsPerPage: "10", defaultPage: "5" }),
  SSidebar: s(sidebar('<s-sidebar ATTRS />'), { items: "entries", collapsible: "'icon'",class:"'sv:h-full'" }, sideItems),
  SSidebarGroup: s(sidebar('<s-sidebar collapsible="none"><s-sidebar-group ATTRS><s-sidebar-menu-item value="draft" label="我的草稿" /></s-sidebar-group></s-sidebar>'), { label: "'工作区'" }),
  SSidebarMenuItem: s(sidebar('<s-sidebar collapsible="none"><s-sidebar-group label="工作区"><s-sidebar-menu-item ATTRS /></s-sidebar-group></s-sidebar>'), { value: "'draft'", label: "'我的草稿'" }),
  SSidebarInset: s(frame('<s-sidebar-provider class="sv:min-h-0"><s-sidebar-inset ATTRS>工作区正文</s-sidebar-inset></s-sidebar-provider>')),
  SSidebarProvider: s(frame('<s-sidebar-provider ATTRS style="min-height:0"><s-sidebar collapsible="icon" :items="entries" /><template #main><s-sidebar-trigger aria-label="切换侧栏" /></template></s-sidebar-provider>'), { class: "'sv:min-h-0'" }, sideItems),
  SSidebarTrigger: s(frame('<s-sidebar-provider class="sv:min-h-0"><s-sidebar collapsible="icon" :items="entries" /><template #main><s-sidebar-trigger ATTRS aria-label="切换侧栏" /></template></s-sidebar-provider>'), {}, sideItems),
  SStepper: s('<s-stepper ATTRS />', { items: "steps", linear: "false" }, steps),
  SStepperItem: s('<s-stepper :linear="false"><s-stepper-item ATTRS /><s-stepper-item :step="2" label="审核" /></s-stepper>', { step: "1", title: "'草稿'" }),
  STabs: s(frame('<s-tabs ATTRS />'), { items: "entries", defaultValue: "'draft'", ariaLabel: "'文档状态'" }, panels),
  STabPane: s(frame('<s-tabs default-value="draft"><s-tab-pane ATTRS /><s-tab-pane value="review" label="审核" content="待审核文档" /></s-tabs>'), { value: "'draft'", label: "'草稿'", content: "'草稿中的文档'" }),
  SAlert: s(frame('<s-alert ATTRS />'), { title: "'同步完成'", description: "'项目资料已保存。'" }),
  SAlertDialog: { ...overlay("alert-dialog"), attrs: { title: "'归档项目'", description: "'归档后可在历史记录中查看。'", confirmLabel: "'归档'", cancelLabel: "'取消'" } },
  SDialog: { ...overlay("dialog"), attrs: { title: "'项目资料'", description: "'查看评审安排。'", content: "'设计稿与变更记录'" } },
  SDrawer: { ...overlay("drawer"), attrs: { title: "'项目资料'", description: "'查看本周任务。'", content: "'拖动面板边缘调整位置。'" } },
  SSheet: { ...overlay("sheet"), attrs: { title: "'交付清单'", description: "'发布前准备工作。'", content: "'核对设计稿与文档。'" } },
  SHoverCard: overlay("hover-card", "悬停或用 Tab 聚焦“查看详情”触发资料卡。"),
  SPopover: overlay("popover"),
  STooltip: overlay("tooltip", "用 Tab 聚焦或将指针停在“查看详情”上。"),
  STooltipProvider: s('<s-tooltip-provider ATTRS><s-tooltip content="保存文件"><template #trigger><s-button>保存</s-button></template></s-tooltip><s-tooltip content="归档文件"><template #trigger><s-button>归档</s-button></template></s-tooltip></s-tooltip-provider>', {}, {}, "将指针停在按钮上，再移向提示内容。"),
  SToaster: { ...s('<s-button variant="outline" @click="notify.success(\'草稿已保存\')">保存草稿</s-button><s-toaster ATTRS />'), locals: { notify: "toast" } },
  SToast: s('<reka-toast-provider><s-toast ATTRS /><reka-toast-viewport style="position:relative;list-style:none" /></reka-toast-provider>', { defaultOpen: "true", title: "'保存成功'", description: "'文档已同步。'", duration: "15000" }),
  SToastToaster: { ...s('<s-button @click="count++">添加通知</s-button><s-toast-toaster ATTRS><s-toast v-for="n in count" :key="n" :title="\'已保存草稿 \'+n" default-open /></s-toast-toaster>'), state:{count:"0"} },
  SAccordion: s(frame('<s-accordion ATTRS />'), { items: "entries", type: "'single'", collapsible: "true" }, panels),
  SAccordionItem: s(frame('<s-accordion type="single" collapsible><s-accordion-item ATTRS /><s-accordion-item value="review" label="审核" content="审核说明" /></s-accordion>'), { value: "'draft'", label: "'草稿'", content: "'草稿中的文档'" }),
  SAspectRatio: s('<div style="width:min(12rem,100%)"><s-aspect-ratio ATTRS><div style="height:100%;background:var(--sv-muted);display:grid;place-items:center">封面</div></s-aspect-ratio></div>', { ratio: "1.5" }),
  SAvatar: s('<s-avatar ATTRS />', { fallback: "'林舟'" }),
  SBadge: s('<s-badge ATTRS>审核中</s-badge>'),
  SCard: s(frame('<s-card ATTRS />'), { title: "'项目周报'", description: "'本周进展'", content: "'完成了两项评审。'" }),
  SCarousel: s('<div style="width:min(calc(100% - 6rem),18rem);margin:3rem auto"><s-carousel ATTRS><template #item="{item}"><div style="display:grid;place-items:center;min-height:4rem;height:100%;border-radius:var(--sv-radius);background:var(--sv-muted)">{{ item.content }}</div></template></s-carousel></div>', { items: "entries", previousLabel: "'上一项'", nextLabel: "'下一项'" }, panels),
  SCarouselItem: s('<div style="width:min(calc(100% - 6rem),18rem);margin:auto"><s-carousel><s-carousel-item ATTRS /><s-carousel-item>下一项</s-carousel-item></s-carousel></div>', {content:"'周一 · 需求评审'"}),
  SCollapsible: overlay("collapsible"),
  SEmpty: s(frame('<s-empty ATTRS />'), { title: "'暂无草稿'", description: "'创建一份草稿开始写作。'" }),
  SItem: s(frame('<s-item ATTRS />'), { title: "'设计规范'", description: "'更新于周二'" }),
  SItemGroup: s(frame('<s-item-group ATTRS><s-item title="设计规范" /><s-item title="接口文档" /></s-item-group>')),
  SKbd: s('<s-kbd ATTRS />', { keys: "['Ctrl','K']" }),
  SResizablePanelGroup: s(frame('<div style="height:9rem"><s-resizable-panel-group ATTRS><s-resizable-panel :default-size="35">' + panelBody + '</s-resizable-panel>' + otherPanel + '</s-resizable-panel-group></div>'), { direction: "'horizontal'" }),
  SResizablePanel: s(resizable('<s-resizable-panel ATTRS>' + panelBody + '</s-resizable-panel>' + otherPanel), { defaultSize: "35" }),
  SResizableHandle: s(resizable('<s-resizable-panel :default-size="35">' + panelBody + '</s-resizable-panel><s-resizable-handle ATTRS />' + otherPanel), { withHandle: "true" }),
  SScrollArea: s('<s-scroll-area ATTRS><div style="width:24rem"><p v-for="n in 12" :key="n">文档目录 / 第 {{ n }} 章 / 变更记录</p></div></s-scroll-area>', { style: "'height:7rem;width:min(13rem,100%);border:1px solid var(--sv-border)'", type: "'always'" }),
  SSeparator: s('<div style="width:12rem;height:4rem;display:flex;align-items:center;justify-content:center"><s-separator ATTRS /></div>'),
  SSkeleton: s('<s-skeleton ATTRS style="width:8rem;height:1.5rem" />'),
  SSpinner: s('<s-spinner ATTRS aria-label="加载中" />'),
  STypography: s('<s-typography ATTRS>项目周报</s-typography>'),
  SAttachment: s('<s-attachment ATTRS />', { title: "'评审记录.pdf'", description: "'248 KB'", media:"'PDF'", previewable: "true" }),
  SAttachmentGroup: s('<s-attachment-group ATTRS><s-attachment title="设计稿.pdf" /><s-attachment title="清单.csv" /></s-attachment-group>'),
  SBubble: s('<div style="display:flex;flex-direction:column;width:min(100%,24rem)"><s-bubble ATTRS>今天可以开始评审了。</s-bubble></div>', { reactions: "'赞 2'" }),
  SCodeBlock: s(frame('<s-code-block ATTRS />'), { code: "'const ready = true\\nconsole.log(ready)'", title: "'example.js'" }),
  SCodeBlockCopyButton: s('<s-code-block-copy-button ATTRS aria-label="复制命令" />', { value: "'bun run dev'" }),
  SCodeBlockLine: s('<pre><s-code-block-line ATTRS>const ready = true</s-code-block-line></pre>'),
  SCodeBlockToken: s('<code><s-code-block-token ATTRS /></code>'),
  SMarker: s('<s-marker ATTRS>今天</s-marker>'),
  SMessage: s(frame('<s-message ATTRS>审核已通过。</s-message>'), { avatar:"'林'",header: "'林舟'", footer: "'刚刚'" }),
  SMessageScroller: scroller(thread),
  SMessageScrollerProvider: scroller('<s-message-scroller-provider ATTRS><s-message-scroller show-scroll-button style="height:8rem">' + threadItems + '</s-message-scroller></s-message-scroller-provider>'),
  SMessageScrollerItem: scroller('<s-message-scroller style="height:8rem"><s-message-scroller-item ATTRS>置顶消息</s-message-scroller-item>' + threadItems + '</s-message-scroller>'),
  SMessageScrollerButton: scroller('<s-message-scroller style="height:8rem">' + threadItems + '<template #controls><s-message-scroller-button ATTRS aria-label="滚动记录" /></template></s-message-scroller>'),
  SQuestionnaire: s(frame('<s-questionnaire ATTRS @submit.prevent />'), { items: "questions", previousLabel: "'返回'", nextLabel: "'继续'", skipLabel: "'跳过'", submitLabel: "'提交'" }, questions),
  SQuestionnaireItem: s(frame(question('<s-questionnaire-item ATTRS />')), { name: "'notice'", title: "'通知渠道'", choices: "[{value:'邮件',label:'邮件'},{value:'站内信',label:'站内信'}]" }),
  SQuestionnaireChoice: s(frame(questionItem('<s-questionnaire-choice ATTRS /><s-questionnaire-choice value="站内信" label="站内信" />')), { value: "'邮件'", label: "'邮件'" }),
  SQuestionnaireInput: s(frame(questionItem('<s-questionnaire-input ATTRS />'))),
  STrace: s('<s-trace ATTRS><s-trace-line title="检查文档" status="pending" /><s-trace-line title="打包" /></s-trace>'),
  STraceLine: s('<s-trace><s-trace-line ATTRS /></s-trace>', { title: "'检查文档'", description: "'2 项'", details: "'索引和示例均已检查。'" }),
}
scenes.SButtonGroup.state = { size: "16" }
