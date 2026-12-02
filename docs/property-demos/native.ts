import { compare, expr, type Changes, type PropertyDemo } from "./schema"

// Metadata with no painted representation is read back from the actual editing element.
// Explicit examples also distinguish platform hints from enforced constraints.
type Row = [string, unknown, unknown, string]
const icon = (fill: string) => "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 32"><rect width="52" height="32" rx="5" fill="'+fill+'"/></svg>')
const html: Record<string, Row> = {
  accept: ["文件筛选", ".pdf", "image/*", "打开文件选择器，比较建议选择的文件类型。accept 是选择器提示，文件内容仍需验证。"],
  alt: ["图片提交键的替代文本", "搜索", "查找项目", "图片类型输入使用 alt 提供操作名称；普通文本输入框使用 label 或 aria-label。"],
  autocomplete: ["自动填充用途", "off", "email", "聚焦输入框，浏览器可按已保存的邮箱给出建议。是否出现建议取决于本机数据。"],
  autofocus: ["挂载时聚焦", false, true, "切换后查看实际焦点。浏览器允许自动聚焦时，带 autofocus 的原生编辑区会请求焦点。"],
  capture: ["移动端拍摄设备", "user", "environment", "在支持拍摄的手机文件选择器中比较前后摄像头提示。桌面通常仍然显示文件选择器。"],
  checked: ["原生勾选标记", false, true, "比较 checkbox 类型控件的初始勾选。需要绑定布尔勾选状态时使用 Checkbox。"],
  crossorigin: ["跨源图片请求模式", "anonymous", "use-credentials", "比较原生控件收到的请求模式。它依赖浏览器和支持跨源资源的元素，文本输入不会发出图片请求。"],
  disabled: ["禁用输入", false, true, "尝试输入、按 Tab 和提交表单。禁用的字段跳过焦点并从提交数据中排除。"],
  form: ["指定所属表单", "prop-form-alpha", "prop-form-beta", "输入内容后分别读取两个表单。字段由 form 指向的表单收集，即使它在表单之外。"],
  formaction: ["提交目标", "#draft", "#publish", "提交按钮可以覆盖表单的 action。此示例拦截提交，显示按钮的目标地址。"],
  formenctype: ["提交编码", "application/x-www-form-urlencoded", "multipart/form-data", "对比提交按钮覆盖的编码。第二种适合包含文件的 POST 表单。"],
  formmethod: ["提交方法", "get", "post", "点击原生提交按钮，比较用于本次提交的 GET 或 POST。示例在当前页显示配置。"],
  formnovalidate: ["按按钮跳过校验", false, true, "留空必填字段并按提交。启用时该提交按钮允许绕过浏览器校验。"],
  formtarget: ["提交的浏览上下文", "_self", "_blank", "比较提交按钮指定的目标窗口。本页拦截导航，保留可操作的演示。"],
  height: ["图片输入高度", 28, 52, "图片提交按钮使用此高度，普通文本框的尺寸由 CSS 控制。"],
  width: ["图片输入宽度", 52, 96, "比较图片提交按钮的显示宽度，普通文本框的宽度通常由 CSS 控制。"],
  indeterminate: ["原生复选框半选状态", false, true, "比较复选框的半选标记。indeterminate 是 DOM 属性，和 checked 的提交值独立。"],
  list: ["输入建议列表", "prop-list-team", "prop-list-city", "聚焦输入框，使用浏览器建议列表。切换后候选来源从团队变为城市，仍允许自行输入。"],
  max: ["数值上限", 5, 10, "输入 8 后检查表单。最大值为 5 时浏览器报告超出范围。"],
  min: ["数值下限", 0, 5, "输入 2 后检查表单。最小值为 5 时浏览器报告低于下限。"],
  maxlength: ["最大字符数", 4, 8, "连续键入八个英文字母，比较浏览器允许编辑的长度。"],
  minlength: ["最少字符数", 2, 6, "手动输入 abc 再检查表单，比较长度校验结果。空值由 required 单独控制。"],
  multiple: ["多个地址", false, true, "输入两个用逗号分开的邮箱并检查表单。multiple 开启后两个地址可以同时通过校验。"],
  name: ["表单字段名", "title", "subject", "输入文字并检查表单，提交数据的键会跟随 name 改变。"],
  pattern: ["格式校验", "[A-Z]{3}", "[0-9]{3}", "键入 ABC 后检查表单。两组规则分别接受三个大写字母和三位数字。"],
  placeholder: ["空输入的提示", "请输入", "例如：项目周报", "观察空输入时的提示，再输入文字让提示消失。"],
  readonly: ["只读状态", false, true, "尝试编辑已有文字，并检查表单。只读字段可以聚焦、复制和提交。"],
  required: ["必填字段", false, true, "保持空白并检查表单，比较浏览器的 valueMissing 校验。"],
  size: ["原生显示宽度", 8, 20, "size 给出建议字符数。示例让单行控件使用自动宽度以观察差别，实际像素取决于字体。"],
  src: ["图片提交按钮来源", expr("蓝色图片",JSON.stringify(icon("#3978be"))), expr("橙色图片",JSON.stringify(icon("#b35631"))), "两种配置加载不同的内嵌图片作为提交按钮。src 对图像类型的输入生效。"],
  step: ["原生数值步长", 1, 5, "聚焦输入框后按上下方向键，对比每次变化的数值。"],
  type: ["输入类型", "text", "password", "输入一段文字，比较普通文本与原生密码输入的显示。"],
  value: ["原生 value 与组件模型", "草稿", "已发布", "检查实际编辑值。组件通过内部模型管理 value，应用应使用 v-model 或 default-value 设置内容。"],
  innerHTML: ["原生内容属性", "草稿", "评审", "文本控件通过 value 编辑内容。比较 DOM 的 innerHTML 与实际编辑值，两者用途不同。"],
  style: ["内联样式", {width:"9rem"}, {width:"16rem",borderColor:"#3978be"}, "比较编辑区的宽度和边框颜色。带附加内容时样式作用于整个可见外框。"],
  accesskey: ["浏览器快捷键", "j", "k", "使用浏览器对应的快捷键组合聚焦控件，组合键由系统和浏览器决定。"],
  contenteditable: ["可编辑标记", "false", "true", "检查 DOM 中的编辑标记。原生输入仍由自身编辑机制和 readonly 控制。"],
  contextmenu: ["历史菜单标记", "menu-a", "menu-b", "这是历史 HTML 属性。读数用于确认传递值，现代浏览器的自定义菜单可用 ContextMenu。"],
  dir: ["文本书写方向", "ltr", "rtl", "输入一段文字，比较起始位置和光标方向。"],
  draggable: ["原生拖动", false, true, "尝试拖动控件。浏览器依据 draggable 决定元素是否可作为拖动源。"],
  enterkeyhint: ["软键盘回车键", "search", "send", "在手机上聚焦，对比回车键的搜索或发送提示。它只影响键盘提示。"],
  enterKeyHint: ["软键盘回车提示", "next", "done", "在手机上聚焦，比较下一项与完成的按键提示。两种属性拼写对应同一个原生属性。"],
  hidden: ["隐藏控件", false, true, "开启后控件从页面布局中隐藏，下面仍可读取该 DOM 节点。"],
  id: ["标签关联", "prop-field-one", "prop-field-two", "点击两个标签，比较哪个标签能把焦点交给当前输入框。"],
  inert: ["停用交互区域", false, true, "尝试点击或用 Tab 进入控件。inert 会让浏览器跳过这个交互区域。"],
  lang: ["内容语言", "zh-CN", "en-US", "语言标记供语音朗读、拼写工具等使用。文字内容本身保持原样。"],
  spellcheck: ["拼写检查", false, true, "输入拼写有误的英文单词，对比浏览器是否给出标记；结果取决于已启用的词典。"],
  tabindex: ["Tab 导航顺序", 0, -1, "从前一个按钮按 Tab。值为 -1 时跳过此输入框，仍可用鼠标聚焦。"],
  title: ["原生悬停提示", "项目名称", "名称最多十二字", "将鼠标停在输入框上，浏览器会显示当前 title。"],
  translate: ["翻译提示", "yes", "no", "比较浏览器翻译工具接收到的许可，启用页面翻译后可观察具体实现。"],
  radiogroup: ["历史分组标记", "group-a", "group-b", "这是旧式透传字段。原生 radio 通过 name 分组，组件单选请使用 RadioGroup。"],
  role: ["无障碍角色", "textbox", "searchbox", "比较无障碍树中普通文本框与搜索框的角色。"],
  about: ["RDFa 描述对象", "#project", "#review", "about 标识结构化描述的对象，比较 DOM 中的资源标识。"],
  datatype: ["RDFa 数据类型", "xsd:string", "xsd:date", "datatype 为结构化数据指定类型，浏览器不会据此校验输入。"],
  inlist: ["RDFa 集合", false, true, "比较是否标注 RDFa 列表成员身份。它不会创建可选下拉列表。"],
  property: ["RDFa 属性名", "name", "description", "比较结构化描述中使用的谓词名称。"],
  resource: ["RDFa 资源", "#design", "#release", "比较结构化数据引用的资源，编辑区不会因为 resource 执行跳转。"],
  typeof: ["RDFa 资源类型", "schema:Person", "schema:Project", "比较标注的资源类型。"],
  vocab: ["RDFa 词汇表", "https://schema.org/", "http://xmlns.com/foaf/0.1/", "比较结构化标记使用的词汇表 URI。"],
  autocapitalize: ["移动输入大小写", "none", "words", "在支持的软键盘上输入英文，比较单词首字母的默认大小写。"],
  autocorrect: ["自动纠错提示", "off", "on", "在支持自动纠错的键盘中输入英文，观察系统建议。"],
  autosave: ["历史搜索存储名", "project-search", "review-search", "部分浏览器用此历史属性保存搜索记录。现代浏览器可能只保留标记。"],
  color: ["历史颜色属性", "red", "blue", "该透传字段不能可靠设置输入框文字颜色，样式请用 CSS。"],
  itemprop: ["微数据字段", "name", "email", "对比微数据词条中的字段名称。"],
  itemscope: ["微数据作用域", false, true, "比较元素是否建立独立的微数据作用域。"],
  itemtype: ["微数据类型", "https://schema.org/Person", "https://schema.org/Organization", "配合 itemscope 标记微数据的实体类型。"],
  itemid: ["微数据标识", "#person-a", "#person-b", "比较微数据实体的标识。"],
  itemref: ["关联微数据字段", "prop-author", "prop-team", "itemref 引用外部节点的 ID，把该节点的字段纳入微数据条目。"],
  results: ["历史搜索结果数量", 3, 8, "部分旧搜索控件使用 results 限制历史记录数；现代浏览器可能不显示历史列表。"],
  security: ["历史安全标记", "restricted", "auto", "此历史透传字段不会给输入框建立安全隔离，演示只读取实际标记。"],
  unselectable: ["历史选择标记", "off", "on", "旧版浏览器用它影响文本选择。现代页面应使用 CSS 的 user-select。"],
  inputmode: ["软键盘布局", "text", "numeric", "在手机上聚焦查看键盘。numeric 建议数字键盘，字符校验由 pattern 等设置负责。"],
  is: ["自定义内置元素名", "project-entry", "review-entry", "该名称用于已注册的自定义内置元素。示例比较传递值，浏览器支持情况不同。"],
  exportparts: ["导出 Shadow 部件", "entry", "entry:editor", "它描述 Shadow DOM 部件映射。普通文档中的文本框只展示属性透传。"],
  part: ["Shadow 部件名", "field", "editor", "part 为元素命名。组件位于 Shadow DOM 时外部样式可通过 ::part 选择它。"],
  cols: ["文本域列数", 12, 28, "示例使用自动宽度，对比原生 textarea 的建议列数。"],
  dirname: ["提交文字方向", "body.dir", "note.dir", "输入文字并检查表单，浏览器会附带指定名称的书写方向字段。"],
  rows: ["文本域行数", 2, 6, "比较空文本域的初始可见行数，再输入多行文字。"],
  wrap: ["文本域换行提交", "soft", "hard", "输入较长的一行再检查表单。hard 配合 cols 可把视觉换行写进提交值。"],
}

const aria: Record<string, Row> = {
  "activedescendant": ["活动候选项", "prop-opt-a", "prop-opt-b", "辅助技术可依据该 ID 找到保持输入焦点时的活动候选项。"],
  atomic: ["整段播报", "false", "true", "在动态区域内，此标记决定更新局部还是整段朗读。"],
  autocomplete: ["补全方式", "none", "list", "向辅助技术说明是否使用候选列表补全，属性本身不生成候选。"],
  busy: ["更新状态", "false", "true", "声明内容仍在更新，辅助技术可以推迟播报。"],
  checked: ["勾选语义", "false", "true", "该状态用于 checkbox 等角色。文本框上的透传值不会把它变成复选框。"],
  colcount: ["表格总列数", 4, 8, "表格或网格使用此标记报告总列数；文本框没有表格列数语义。"],
  colindex: ["列位置", 1, 3, "此位置用于单元格或行的网格语义，普通输入元素只演示透传。"],
  colspan: ["跨列语义", 1, 2, "用于网格单元格的跨列数量，浏览器不会据此合并文本框。"],
  controls: ["受控区域引用", "prop-opt-a", "prop-opt-b", "查看输入控件与其控制的另一个区域之间的 ID 关联。"],
  current: ["当前项", "false", "step", "标记集合中代表当前步骤的元素，与选中值分别管理。"],
  describedby: ["说明关联", "prop-help-a", "prop-help-b", "聚焦输入框，读屏的补充说明来自对应 ID 的文字。"],
  details: ["详细信息关联", "prop-help-a", "prop-help-b", "关联可以进一步阅读的详情节点。"],
  disabled: ["禁用语义", "false", "true", "向辅助技术声明禁用。尝试输入可以看到，仅设置 ARIA 标记不会阻止操作。"],
  dropeffect: ["历史拖放语义", "none", "move", "已弃用的 ARIA 拖放标记；读数展示透传，新的交互应提供清楚的操作提示。"],
  errormessage: ["错误说明关联", "prop-help-a", "prop-help-b", "aria-invalid 为 true 时，错误消息由这个 ID 指定。"],
  expanded: ["展开语义", "false", "true", "展开控件通过它报告关联区域的状态；实际展开由交互代码控制。"],
  flowto: ["备选阅读顺序", "prop-opt-a", "prop-opt-b", "给辅助技术提供后续可阅读节点的 ID。"],
  grabbed: ["历史抓取标记", "false", "true", "已弃用的 ARIA 拖放状态，示例比较原生属性值。"],
  haspopup: ["弹出层类型", "listbox", "dialog", "声明触发控件可打开的浮层角色，标记本身不会创建浮层。"],
  hidden: ["从无障碍树隐藏", "false", "true", "此标记改变辅助技术可见性。示例停用焦点以避免将可操作输入藏在无障碍树外。"],
  invalid: ["无效状态", "false", "true", "切换后比较错误边框和无障碍状态；校验规则由表单提供。"],
  keyshortcuts: ["快捷键说明", "Alt+J", "Alt+K", "描述应用提供的快捷键；该属性本身不会注册键盘事件。"],
  label: ["无障碍名称", "项目名称", "审核备注", "比较编辑区在无障碍树中的名称。"],
  labelledby: ["名称来源", "prop-help-a", "prop-help-b", "无障碍名称来自该 ID 对应的可见文字。"],
  level: ["层级", 1, 2, "标题或树项用它声明层级；普通文本框不具备这种层级语义。"],
  live: ["动态播报策略", "off", "polite", "在支持的动态区域内，polite 会等待适当时机播报更新。"],
  modal: ["模态语义", "false", "true", "该状态属于 dialog 或 alertdialog，设置在普通文本框上不会产生模态交互。"],
  multiline: ["多行编辑语义", "false", "true", "声明文本框的多行语义。实际能否输入换行由 input 或 textarea 元素决定。"],
  multiselectable: ["多选语义", "false", "true", "用于 listbox 等选择集合。文本编辑器不会因它而获得多选功能。"],
  orientation: ["控件方向语义", "horizontal", "vertical", "对支持方向的角色说明方向，视觉排列仍由布局决定。"],
  owns: ["逻辑子节点", "prop-opt-a", "prop-opt-b", "通过 ID 声明无障碍树中的拥有关系。"],
  placeholder: ["无障碍占位说明", "项目", "项目名称", "向辅助技术提供空值提示；可见占位文字应设置 placeholder。"],
  posinset: ["集合位置", 1, 2, "列表项等集合成员可报告自己的序号，从 1 开始。"],
  pressed: ["按下状态", "false", "true", "该状态用于切换按钮，文本框透传它不会获得 Toggle 的行为。"],
  readonly: ["只读语义", "false", "true", "比较无障碍状态，实际阻止编辑应设置原生 readonly。"],
  relevant: ["需要播报的变化", "additions", "text", "描述动态区域里哪些内容变化值得播报。"],
  required: ["必填语义", "false", "true", "比较辅助技术收到的必填提示，浏览器校验应使用 required。"],
  roledescription: ["角色说明", "项目编辑器", "备注编辑器", "提供面向用户的角色说明，底层角色和键盘操作保持原有语义。"],
  rowcount: ["表格总行数", 5, 20, "网格或表格用它声明总行数，普通文本框不会增加行。"],
  rowindex: ["行位置", 1, 3, "用于网格行或单元格的逻辑行号。"],
  rowspan: ["跨行语义", 1, 2, "网格单元格可报告跨行数量，实际布局需要相应表格结构。"],
  selected: ["选择语义", "false", "true", "用于 option、tab 等角色。文本输入的值仍由编辑模型管理。"],
  setsize: ["集合大小", 3, 10, "允许集合成员向辅助技术报告完整集合大小。"],
  sort: ["排序语义", "ascending", "descending", "通常写在表头上，告诉辅助技术当前排序方向；标记本身不会重排数据。"],
  valuemax: ["范围上限语义", 10, 100, "用于范围控件报告上限。实际数值限制通过 min 和 max 设置。"],
  valuemin: ["范围下限语义", 0, 10, "用于范围控件报告下限。该属性单独使用不会执行校验。"],
  valuenow: ["当前数值语义", 2, 8, "范围控件可报告当前数值，真实编辑值仍由模型决定。"],
  valuetext: ["数值朗读文本", "低", "高", "为数值提供可朗读的描述，例如滑块档位。"],
}
const nativeOwners = new Set(["SInput", "STextarea", "SInputOtp"])
export function nativeDemo(owner: string, name: string): PropertyDemo | undefined {
  if (!nativeOwners.has(owner)) return
  const row = name.startsWith("aria-") ? aria[name.slice(5)] : html[name]
  if (!row) return
  if (owner === "SInputOtp" && ["maxlength","type","pattern","placeholder"].includes(name)) return
  const [title, a, b, description] = row
  const selector = owner === "STextarea" ? "textarea" : "input"
  const changes: Changes = { observe: { selector, attribute: name.toLowerCase() } }
  const attrs: Record<string,string | null> = {}
  let help = description
  if (owner === "SInputOtp" && ["accept","capture","alt","checked","indeterminate","height","width","src","max","min","step","multiple","size","value"].includes(name))
    help = "验证码组件使用文本编辑层；这里比较底层输入元素收到的值。文件、图片和数值输入的专用行为请在对应类型的 Input 中体验。"
  if (["name","required","readonly","disabled","minlength","pattern","dirname","wrap"].includes(name)) changes.form = true
  if (["max","min","step"].includes(name) && owner === "SInput") { attrs.type = "'number'"; changes.form = true }
  if (name === "multiple" && owner === "SInput") { attrs.type = "'email'"; changes.form = true }
  if (["accept","capture"].includes(name) && owner === "SInput") { attrs.type = "'file'"; if (name === "capture") attrs.accept = "'image/*'" }
  if (["alt","width","height","src"].includes(name) && owner === "SInput") {
    Object.assign(attrs, { type: "'image'", src: JSON.stringify(icon("#3978be")), alt: "'提交'", width: "52", height: "32" })
    changes.form = true
  }
  if (["checked","indeterminate"].includes(name) && owner === "SInput") { attrs.type = "'checkbox'"; changes.observe = { selector, property: name } }
  if (name === "readonly") attrs.defaultValue = "'项目周报'"
  if (name === "value" || name === "innerHTML") changes.observe = { selector, property: "value" }
  if (name === "size" || name === "cols") attrs.style = "'width:auto;max-width:100%'"
  if (name === "wrap") { attrs.cols = "12"; attrs.name = "'body'"; attrs.style = "'width:auto'"; attrs.defaultValue = "'这是一份用于观察原生文本域换行提交行为的项目周报。'" }
  if (name === "tabindex") changes.template = '<button type="button">起点</button><TARGET ATTRS /><button type="button">终点</button>'
  if (name === "id") changes.template = '<label for="prop-field-one">项目</label> <label for="prop-field-two">备注</label><TARGET ATTRS />'
  if (name === "list") changes.template = '<TARGET ATTRS /><datalist id="prop-list-team"><option value="设计组" /></datalist><datalist id="prop-list-city"><option value="上海" /></datalist>'
  if (name === "form") {
    changes.template = '<form id="prop-form-alpha"></form><form id="prop-form-beta"></form><TARGET ATTRS /><button type="button" @click="result=readForms()">读取两个表单</button><output>{{ result }}</output>'
    attrs.name = "'title'"; attrs.defaultValue = "'周报'"; changes.state = { result: "''" }
    changes.locals = { readForms: "()=>['prop-form-alpha','prop-form-beta'].map(id => JSON.stringify(Object.fromEntries(new FormData(document.getElementById(id))))).join(' / ')" }
  }
  if (name.startsWith("form") && name !== "form" && owner === "SInput") {
    attrs.type = "'submit'"; attrs.defaultValue = "'提交'"
    changes.template = '<form @submit.prevent="result = \'已触发提交\'"><label>项目名称 <input required /></label><TARGET ATTRS /><output>{{ result }}</output></form>'
    changes.state = { result: "''" }
  } else if (name.startsWith("form") && name !== "form" && owner === "SInputOtp") help = "此属性适用于提交按钮。验证码文本输入层只展示实际透传值；它不会提交表单或改变提交配置。"
  if (name === "autofocus") changes.observe = { selector, property: "focus" }
  if (name === "itemtype" || name === "itemid") attrs.itemscope = "true"
  if (name === "aria-errormessage") attrs["aria-invalid"] = "'true'"
  if (name === "aria-hidden") { attrs.disabled = "true"; attrs.tabindex = "-1" }
  if (name === "role" && owner === "SInput") attrs.type = "'text'"
  if (name === "itemref") {
    attrs.itemscope = "true"
    changes.template = '<div><TARGET ATTRS /><small id="prop-author" itemprop="author">作者 林舟</small> · <small id="prop-team" itemprop="department">评审组</small></div>'
  } else if (a === "prop-help-a") {
    changes.template = '<div><TARGET ATTRS /><small id="prop-help-a">工单标题</small> · <small id="prop-help-b">填写审核备注</small></div>'
  } else if (a === "prop-opt-a" || name === "aria-activedescendant") {
    changes.template = '<div><TARGET ATTRS /><ul id="prop-states" role="listbox" aria-label="候选状态"><li role="option" id="prop-opt-a">草稿</li><li role="option" id="prop-opt-b">审核中</li></ul></div>'
    if (name === "aria-activedescendant") Object.assign(attrs,{role:"'combobox'","aria-controls":"'prop-states'","aria-expanded":"true"})
  }
  if (owner === "SInputOtp" && name === "size") help = "size 传给实际的验证码输入元素。可见格子的数量由 maxlength 决定，尺寸由格子样式控制。"
  if (owner === "SInputOtp" && name === "value") help = "查看验证码编辑层当前的值。设置初始验证码使用 default-value，双向同步使用 v-model。"
  changes.attrs = attrs
  return compare(title, help, a, b, changes)
}
