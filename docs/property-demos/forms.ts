import { choose, compare as c, flag, expr, type Changes, type PropertyDemo, type Recipes } from "./schema"

export function modelCases(first: unknown, second: unknown, detail: string, changes: Changes = {}): Recipes {
  return {
    modelValue: c("绑定当前值", detail + " 操作后可在绑定值读数中查看变化。", first, second, { ...changes, model: true }),
    defaultValue: c("设置初始值", detail + " 切换配置会重新挂载；随后可由组件自行更新。", first, second, changes),
  }
}
const inputModel = modelCases("", "设计评审", "比较空输入与预先填好的内容。")
const addons: Recipes = Object.fromEntries(Object.entries({ prefix: "前缀", suffix: "后缀", top: "顶部附加区", bottom: "底部附加区" }).map(([name, title]) => [
  name, c(title, "切换后观察内容与编辑区共用边框的位置。点击附加文字可聚焦编辑区。", undefined, { prefix: "https://", suffix: "元", top: "项目资料", bottom: "仅团队成员可见" }[name]),
]))
const selected = modelCases("draft", "review", "比较初次选中的状态。", { attrs: { multiple: null } })
const check = modelCases(false, true, "比较是否已勾选。")
const checkValues = c("选中值", "切换选项标识后勾选“姓名”，查看组模型中保存的实际值。", "name", "displayName", {
  template: '<s-checkbox-group v-model="picked"><s-checkbox-button ATTRS /></s-checkbox-group><output>{{ picked }}</output>', state: { picked: "[]" },
})
const parent = flag("全选控件", "点击“全部”，再单独取消一项；父复选框根据 all-values 显示全选、半选或未选。", {
  template: '<s-checkbox-group v-model="picked" :all-values="[\'mail\',\'app\']"><TARGET ATTRS /><s-checkbox value="mail" label="邮件" /><s-checkbox value="app" label="站内信" /></s-checkbox-group><output>{{ picked }}</output>',
  attrs: { label: "'全部'", value: "'all'" }, state: { picked: "['mail']" },
})
function checkedValue(name: "trueValue" | "falseValue") {
  return c(name === "trueValue" ? "选中时的模型值" : "取消时的模型值", "点击控件，比较勾选状态和输出的布尔值。两种配置使用相反的布尔映射。",
    name === "trueValue", name !== "trueValue", {
      template: '<TARGET ATTRS /><output>绑定值 {{ checked }}</output>', attrs: { "v-model": "checked", [name === "trueValue" ? "falseValue" : "trueValue"]: "!setting" }, state: { checked: "false" },
    })
}
const booleanValues = { trueValue: checkedValue("trueValue"), falseValue: checkedValue("falseValue") }
const nativeCheckbox = (tag: string) => '<form @submit.prevent="data = readForm($event.currentTarget)"><' + tag + ' ATTRS name="sync" default-value /><button type="submit">读取提交值</button><output>{{ data }}</output></form>'
const formValue = (tag: string) => c("提交值", "保持选中后读取表单，对比提交给 sync 字段的标识。", "yes", "enabled", { template: nativeCheckbox(tag), locals: {readForm:"form=>JSON.stringify(Object.fromEntries(new FormData(form)))"}, state: { data: "''" }, attrs: { value: null } })
const typeGroup = (regular: string, label: string) => c("按钮外观", "“草稿”初始选中。切换后比较" + label + "和连排按钮的外观，再点击“审核中”体验选择。", regular, "button", {attrs:{defaultValue:regular === "radio" ? "'draft'" : "['draft']"}})
const optionValue = (owner: string) => c("选项标识", "选择“草稿”后比较模型中的标识；标签文字相同，提交值可以不同。", "draft", "editing", {
  template: '<s-' + owner + ' v-model="picked" aria-label="文档状态"><TARGET ATTRS /></s-' + owner + '><output>选择值 {{ picked }}</output>',
  state: { picked: "undefined" }, attrs: { label: "'草稿'" },
})
const chooseMax = choose("最多选择项数", "依次勾选草稿、审核中和已完成。达到上限后，先取消一项才能继续选择。", [1, 2, 3], { attrs: { multiple: "true" } })
const characterLimit = choose("字数限制", "持续输入文字，下方实时显示已输入的字符数。达到上限后，输入框会停止接收新字符。", [4, 8, 16], {
  template:'<TARGET ATTRS v-model="text" /><output>{{ text.length }} / {{ setting }}</output>', state:{text:"''"},
})
const readOnlyEditor = c("只读内容","尝试编辑或复制已有文字。只读模式下仍可聚焦并选中文本。",expr("可编辑","false"),expr("只读","true"),{attrs:{defaultValue:"'本周设计评审'"}})
const keyNav = flag("键盘导航焦点", "用 Tab 进入按钮组，再按左右方向键和空格。比较逐项 Tab 与组内方向键导航。")
const formDefaults = modelCases({ title: "首稿" }, { title: "修订稿" }, "初始字段值会填入工单标题。")
const toggleField = '<s-button type="button" variant="outline" @click="visible = !visible">{{ visible ? \'移除标题字段\' : \'重新显示标题字段\' }}</s-button>'
const submit = '<s-button type="submit">提交</s-button><output>{{ result }}</output>'
const retain = (field: boolean) => flag("移除字段时保留值", "输入工单标题，移除字段后提交，比较结果是否仍包含 title。", {
  template: '<s-form' + (field ? '' : ' ATTRS') + ' @submit="values => result = JSON.stringify(values)">' + toggleField +
    '<s-form-field v-if="visible" ' + (field ? 'ATTRS' : 'name="title" label="工单标题"') + ' />' + submit + '</s-form>',
  state: { visible: "true", result: "''" },
})
const fieldTriggers = { validateOnInput: "输入字符", validateOnBlur: "移出焦点", validateOnChange: "提交一次原生 change", validateOnModelUpdate: "更新子组件的 v-model" }
function validationTrigger(key: keyof typeof fieldTriggers) {
  return flag("字段校验时机", "只启用正在比较的触发器。输入一个字符后" + fieldTriggers[key] + "，观察何时显示“至少两个字”。", {
    template: '<s-form><s-form-field ATTRS /></s-form>',
    attrs: { rules: "v => String(v ?? '').length >= 2 || '至少两个字'", ...Object.fromEntries(Object.keys(fieldTriggers).filter(v => v !== key).map(v => [v, "false"])) },
  })
}
const selectSearch = { ...selected, renderValue: c("已选内容的渲染", "选择状态后比较触发器显示的摘要，回调接收真实的 modelValue。", undefined, expr("带前缀", "({modelValue}) => h('strong', '已选 · ' + modelValue)"), { attrs: { defaultValue: "'draft'" } }) }
export const formRecipes: Record<string, Recipes> = {
  SButton: {
    type: c("表单按钮类型", "点击按钮，比较普通操作与触发表单提交。", "button", "submit", { template: '<form @submit.prevent="count++"><s-button ATTRS>执行操作</s-button><output> 提交 {{ count }} 次</output></form>', state: { count: "0" } }),
    disabled: flag("禁用按钮", "点击保存按钮。禁用时计数不再增加，也不会通过 Tab 获得焦点。"),
  },
  SInput: { ...inputModel, ...addons, maxlength:characterLimit, readonly:readOnlyEditor,
    disabled:c("禁用输入","试着点击输入框或用键盘输入。禁用后，现有内容保留，编辑区退出键盘导航。",expr("可用","false"),expr("禁用","true"),{attrs:{defaultValue:"'设计评审'"}}),
    type: choose("输入类型", "切换后观察同一段内容的显示方式，以及浏览器为搜索、邮箱或密码输入提供的交互。", ["text","password","search","email"],{attrs:{defaultValue:"'review@example.com'"}}),
    prefix:choose("前缀", "前缀显示在输入区左侧。编辑文本时，固定的协议或币种符号会保留。",[undefined,"https://","¥"],{attrs:{placeholder:"'输入内容'"}}),
    suffix:choose("后缀", "单位固定在输入区右侧。修改数值时，输入内容和单位分别显示。",[undefined,"元","kg","%"],{attrs:{defaultValue:"'24'"}}),
  },
  STextarea: { ...inputModel, ...addons, maxlength:characterLimit, readonly:readOnlyEditor,
    rows:choose("可见行数","比较同一份评审记录在不同初始高度下能显示多少行。",[2,4,6],{attrs:{style:"'field-sizing:fixed;min-height:0'",defaultValue:"'项目周报\\n完成视觉整理\\n更新组件示例\\n核对交互细节\\n准备上线评审\\n归档交付记录'"}}),
  },
  SSelect: {
    ...selectSearch,
    contentProps: c("面板定位", "先选一项，再次打开列表，观察选中项与触发器的位置。",
      expr("靠近触发器", "{ position: 'popper' }"), expr("对齐选中项", "{ position: 'item-aligned' }"),
      { attrs: { defaultValue: "'review'" } }),
    multiple: flag("多选状态", "连续点选草稿和审核中，比较第二次选择是否替换第一次选择。"),
    nullableValue: c("空选项的值", "保持未选择，比较隐藏原生 select 的第一个 option.value。再点“检查表单”查看实际提交数据：当前版本使用非空标识时，空选择可能不提交 status。", "", "none", { form: true, attrs: { name: "'status'" }, observe:{ selector:"select option:first-child",property:"value" } }),
    autocomplete: c("表单自动填充", "为隐藏的原生选择器设置自动填充用途，查看其 autocomplete 属性。", "off", "organization", { form: true, attrs: { name: "'status'" }, observe: { selector: "select", attribute: "autocomplete" } }),
  },
  SOption: { value: optionValue("select"), textValue: c("可检索的别名", "打开组合框输入 draft。英文别名配置会找到标签为“草稿”的选项。", "草稿", "草稿 draft", { template: '<s-combobox aria-label="查找状态" placeholder="选择状态" search-placeholder="输入 draft 搜索"><s-option ATTRS /></s-combobox>' }) },
  SSwitch: { ...check, ...booleanValues, value: formValue("s-switch"),
    label:choose("右侧标签","点击右侧文字也可以切换开关。标签支持直接传入文字或 Vue 节点。", ["邮件提醒","桌面通知",expr("带图标的标签","h('span','✉ 邮件提醒')")]),
    leftLabel:choose("左侧标签", "给同一个开关加上左侧说明，比较单侧和双侧标签的布局。", [undefined,"通知","工作日"], {attrs:{label:"'邮件提醒'"}}),
  },
  SCheckbox: { ...check, ...booleanValues, value: formValue("s-checkbox"), parent,
    modelValue:choose("未选、半选与全选","半选表示部分项目已勾选。点击复选框，观察绑定值随选择更新。",[expr("未选","false"),expr("半选","'indeterminate'"),expr("全选","true")],{model:true}),
  },
  SCheckboxButton: { ...modelCases(false,true,"比较独立按钮的勾选状态，再点击按钮改变选择。",{template:'<s-checkbox-button ATTRS />'}), ...booleanValues, value: checkValues, parent },
  SCheckboxGroup: {
    ...modelCases(["draft"], ["review", "done"], "比较初始勾选的按钮，可继续增减选项。"),
    type: typeGroup("checkbox", "复选框"), max: { ...chooseMax, attrs: {} }, rovingFocus: keyNav,
    allValues: c("全选覆盖范围", "点击“全部”。比较全选影响哪些已注册选项。", ["mail"], ["mail","app"], {
      template: '<s-checkbox-group ATTRS v-model="picked"><s-checkbox parent label="全部" /><s-checkbox value="mail" label="邮件" /><s-checkbox value="app" label="站内信" /></s-checkbox-group><output>{{ picked }}</output>', state: { picked: "[]" }, attrs: { options: null, type: null },
    }),
    orientation: c("方向与键盘", "纵向时按钮从上到下排列。已开启组内焦点，可以用上下方向键移动。", "horizontal", "vertical", { attrs: { rovingFocus: "true" } }),
    loop: flag("循环移动焦点", "启用组内焦点后，从最后一个按钮按右方向键，比较是否回到首项。", { attrs: { rovingFocus: "true", orientation: "'horizontal'" } }),
  },
  SRadioGroup: { ...selected, type: typeGroup("radio", "圆形单选项"),
    disabled:flag("禁用整组","开启后，每个选项都无法重新选择；当前选中的「草稿」仍然可见。",{attrs:{defaultValue:"'draft'"}}),
  },
  SRadioButton: { value: optionValue("radio-group") },
  SRadioGroupItem: { value: optionValue("radio-group"),disabled:flag("禁用单个选项","尝试选择「日报」。禁用该项时，同组的「周报」仍可选择。") },
  SSlider: {
    step: choose("滑动步长","聚焦滑块后按一次右方向键，或拖动手柄，观察数值在相邻刻度间如何变化。",[1,5,10,25],{
      template:'<div style="width:min(100%,22rem)"><s-slider ATTRS v-model="amount" /><output>当前值 {{ amount[0] }}</output></div>',attrs:{defaultValue:null},state:{amount:"[50]"},
    }),
    ...modelCases([20], [70], "比较滑块所在刻度并拖动手柄。"),
    min: c("起始刻度", "按 Home 移到开始位置，读取可访问最小值。", 0, 20, { observe: { selector: "[role=slider]", attribute: "aria-valuemin" } }),
    max: c("终点刻度", "按 End 移到末端，读取可访问最大值。", 50, 100, { observe: { selector: "[role=slider]", attribute: "aria-valuemax" } }),
    inverted: flag("反转刻度", "比较相同数值所在的位置，再从画轨两端点击改变数值。"),
    minStepsBetweenThumbs: c("双手柄最小间隔", "把两个手柄拖向彼此，对比最小间隔的步数。", 0, 3, { attrs: { defaultValue: "[30,70]", step: "10" } }),
    thumbAlignment: c("手柄边界对齐", "手柄位于最小值时，比较中心或边缘与轨道起点的对齐。", "contain", "overflow", { attrs: { defaultValue: "[0]" } }),
  },
  SButtonGroup: { separated: flag("操作之间的分隔线", "观察两个实心按钮的接缝，开启后组件插入分隔元素。", { template: '<s-button-group ATTRS><s-button variant="secondary">上一步</s-button><s-button variant="secondary">下一步</s-button></s-button-group>' }) },
  SCombobox: {
    ...selectSearch, max: chooseMax,
    openOnFocus: flag("获得焦点时打开", "用 Tab 进入组合框的输入层，比较获得焦点时是否请求展开；外部按钮仍可手动打开。"),
    openOnClick: flag("点击输入层时打开", "点击组合框的输入层，比较它是否请求打开。此组件的搜索输入位于下拉面板内，外部触发按钮有独立的打开行为。"),
    resetSearchTermOnBlur: flag("失焦时重置搜索", "搜索“草稿”后移出焦点，再打开面板观察搜索框。"),
    resetSearchTermOnSelect: flag("选择后重置搜索", "输入“草稿”并选择匹配项，再次打开查看搜索词。"),
    ignoreFilter: flag("由调用方筛选", "输入与所有标签都不匹配的文字，比较组件是否仍展示传入的选项。"),
    resetModelValueOnClear: flag("清空时重置选择", "先选择一项，再编辑并清空搜索词，比较绑定值。", {attrs:{ "v-model":"picked", clearable:"true"},state:{picked:"'draft'"},template:'<s-combobox ATTRS /><output>选择值 {{ picked }}</output>'}),
    clearValue: c("自定义清空值", "启用清空重置后，在搜索框中输入文字再全部删除，观察更新的模型值。", expr("空值","() => null"),expr("草稿","() => 'draft'"), {template:'<s-combobox ATTRS /><output>{{ picked }}</output>',state:{picked:"'review'"},attrs:{"v-model":"picked",resetModelValueOnClear:"true",clearable:"true"}}),
    searchPlaceholder: c("搜索框提示", "打开面板，查看搜索框内的空值提示。", "搜索", "输入状态名称"),
    clearable: flag("清除搜索按钮", "打开面板并输入文字，观察搜索框旁是否出现清除按钮。"),
  },
  SField: {
    controlId: c("关联编辑控件", "点击字段标签后输入，查看真实输入元素的 id。", "prop-title", "prop-subject", { observe: {selector:"input",attribute:"id"} }),
    error: c("错误信息", "比较正常状态与错误信息，编辑区的 aria-invalid 会同步更新。", undefined, "名称已被占用。"),
    errors: choose("多条校验结果", "错误数组决定输入框下方列出的消息。", [expr("通过校验","[]"),expr("一条错误","['请填写名称。']"),expr("多条错误","['至少两个字。',{message:'名称不能包含空格。'}]")]),
    orientation: choose("字段排版", "比较标签与输入框的排列。responsive 会根据字段组的可用宽度切换布局。", ["vertical", "horizontal", "responsive"],{template:'<s-field-set style="width:min(100%,42rem)"><s-field ATTRS><s-input placeholder="输入项目名称" /></s-field></s-field-set>'}),
  },
  SFieldSet: { legend: c("字段组标题", "比较整个字段集合的 legend。", "个人资料", "项目资料"), legendVariant: c("标题样式", "比较组标题与标签式标题的字号和字重。", "legend", "label") },
  SForm: {
    onSubmit:c("读取有效提交","填写标题并提交，比较回调以字段值或完整表单记录生成的结果。",expr("标题","values=>values.title"),expr("全部字段","values=>JSON.stringify(values)"),{
      template:'<s-form ATTRS><s-form-field name="title" label="工单标题" :rules="v => !!v || \'请填写标题\'" /><s-button type="submit">提交</s-button><output>{{ result }}</output></s-form>',
      binding:"values=>result=setting(values)",state:{result:"''"}}),
    onInvalidSubmit:c("读取校验失败的提交","留空标题再提交。比较失败回调收到的字段名或每个字段的错误消息。",expr("字段名","({errors})=>Object.keys(errors).join('、')"),expr("错误消息","({errors})=>Object.values(errors).join('、')"),{
      template:'<s-form ATTRS><s-form-field name="title" label="工单标题" :rules="v => !!v || \'请填写标题\'" /><s-button type="submit">提交</s-button><output>{{ result }}</output></s-form>',
      binding:"submission=>result=setting(submission)",state:{result:"''"}}),
    ...formDefaults, initialValues: choose("新建与回填表单", "新建工单时标题为空。编辑已有工单时可用 initialValues 回填，修改标题后提交可读取新值。", [expr("新建","{}"),expr("编辑草稿","{title:'草稿'}"),expr("编辑发布单","{title:'发布清单'}")]),
    initialErrors: c("服务器错误", "比较首次渲染时字段下的错误消息，再输入合法内容重新校验。", {}, {title:"名称已存在。"}),
    initialTouched: c("初始触碰状态", "观察表单插槽的 meta.touched，再聚焦并离开字段。", {}, {title:true}, {template:'<s-form ATTRS v-slot="{meta}"><s-form-field name="title" label="标题" /><output>已触碰 {{ meta.touched }}</output></s-form>'}),
    validationSchema: c("整表校验规则", "输入两个字符并提交，比较整表规则对标题长度的要求。", expr("必填","{title: v => !!v || '请填写标题'}"),expr("至少四字","{title: v => String(v ?? '').length >= 4 || '至少四个字'}")),
    validateOnMount: flag("挂载即校验", "保持初始标题为空，比较首次渲染是否立即给出校验错误。", {attrs:{validationSchema:"{title:v => !!v || '请填写标题'}"}}),
    keepValues: retain(false),
    name: c("表单调试名称", "打开 Vue Devtools 的 vee-validate 面板，比较表单的注册名称；字段提交名仍是 title。", "DraftForm","PublishForm"),
  },
  SFormField: {
    ...inputModel, name: c("字段路径", "填写标题并提交，查看值出现在普通键还是嵌套对象中。", "title","project.title"),
    rules: c("字段规则", "输入三个字符并提交，比较两个长度限制。", expr("至少两字","v => String(v ?? '').length >= 2 || '至少两字'"), expr("至少五字","v => String(v ?? '').length >= 5 || '至少五字'")),
    controlId: c("编辑区 ID", "查看实际输入元素与标签 for 的对应关系。", "prop-editor","prop-review",{observe:{selector:"input",attribute:"id"}}),
    error: c("自定义错误显示", "留空并提交，比较校验失败后的错误区渲染。", expr("规则消息","undefined"),expr("带说明","({message}) => h('strong','请检查：'+message)")),
    bails: flag("遇错停止校验", "留空提交时，比较错误列表是否继续包含第二条规则的结果。", {attrs:{rules:"[v=>!!v || '不能为空',v=>String(v ?? '').length>=3 || '至少三字']"},template:'<s-form><s-form-field ATTRS v-slot="{field,errors}"><input v-bind="field" /><output>{{ errors.join(\'、\') }}</output></s-form-field><button type="submit">校验</button></s-form>'}),
    uncheckedValue: c("取消勾选的字段值", "勾选再取消，然后提交表单，查看取消时写入的值。", "否","暂缓",{template:'<s-form @submit="values => result=JSON.stringify(values)"><s-form-field ATTRS v-slot="{field}"><input v-bind="field" type="checkbox" value="同意" aria-label="同意" /></s-form-field>'+submit+'</s-form>',attrs:{type:"'checkbox'",value:"'同意'",rules:null,label:null}}),
    validateOnInput: validationTrigger("validateOnInput"), validateOnChange: validationTrigger("validateOnChange"),
    validateOnBlur: validationTrigger("validateOnBlur"), validateOnModelUpdate: validationTrigger("validateOnModelUpdate"),
    validateOnMount: flag("字段挂载即校验", "保持标题为空，对比首次挂载时是否显示必填错误。"),
    standalone: flag("独立字段", "填写工单标题后提交，对比此字段是否纳入表单结果。"),
    modelModifiers: c("模型修饰符", "编辑带首尾空格的文字，观察模型输出。此对象由 Vue 的 v-model 修饰符生成。", {}, {trim:true}, {attrs:{"v-model":"fieldText"}, state:{fieldText:"''"},template:'<s-form><s-form-field ATTRS /><output>{{ JSON.stringify(fieldText) }}</output></s-form>'}),
    keepValue: retain(true),
  },
  SFormFieldArray: { name: c("数组字段路径", "比较 editors 和 readers 两个数组，添加或移除一行只修改选中的数组。", "editors","readers") },
  SInputOtp: {
    ...modelCases("04","0427","比较短代码与完整代码。"),
    maxlength:choose("验证码位数","连续输入数字，比较能填写的格数与允许的最大长度。",[4,6,8]),
    mask:flag("遮挡验证码","切换后对比同一个四位验证码的格子。可以重新输入，开头的 0 也会保留。",{attrs:{defaultValue:"'0427'"}}),
    type:c("原生输入类型","查看输入层的 type。需要同时遮住展示格和输入层时请使用 mask。","text","tel",{observe:{selector:"input",attribute:"type"}}),
    pattern:choose("允许的验证码字符","分别输入 A、2 和小写字母，观察编辑区会接受哪些字符。",[expr("数字","'^[0-9]*$'"),expr("大写字母","'^[A-Z]*$'"),expr("字母和数字","'^[a-zA-Z0-9]*$'")]),
    placeholder:c("占位字符","比较空格提供给 #cell 的 placeholderChar。输入后会显示真实字符。","----","0000",{template:'<s-input-otp ATTRS><template #cell="{char,placeholderChar}">{{ char ?? placeholderChar }}</template></s-input-otp>'}),
    containerClass:c("显示格容器样式","虚线标出整组字符格的外层。当前组件显式管理 container-class，样式入口为 class；对比实际容器标记。",undefined,"prop-example-outline",{observe:{selector:"[data-input-otp-container]",attribute:"class"}}),
    pushPasswordManagerStrategy:c("密码管理器徽标空间","使用浏览器密码管理器时比较是否为徽标扩展输入层空间。未安装相关扩展时可以没有可见差别。","none","increase-width"),
    noScriptCssFallback:c("关闭 JavaScript 时的样式","比较 noscript 节点中的备用样式。要体验浏览器实际回退，请将示例服务端渲染后禁用 JavaScript。",null,"[data-input-otp]{color:inherit!important}",{observe:{selector:"noscript",property:"textContent"}}),
    nonce:c("注入样式的 nonce","查看当前文档首次挂载验证码时创建的样式表 nonce。站点的 CSP 可使用这个值允许对应的样式。","demo-one","demo-two",{observe:{selector:"head style#input-otp-style",property:"nonce"}}),
    pasteTransformer:c("粘贴前清洗","粘贴 04-27，比较进入验证码格的内容。",expr("原样粘贴","undefined"),expr("去掉分隔符","text => (text ?? '').replaceAll('-', '')")),
  },
  SLabel:{ for:c("关联输入","点击「编辑资料」，观察焦点进入名称还是备注输入框。",expr("项目名称","'prop-project-title'"),expr("项目备注","'prop-project-note'"),{
    template:'<div style="display:grid;gap:.5rem;width:min(100%,20rem)"><s-label ATTRS>编辑资料</s-label><s-input id="prop-project-title" aria-label="项目名称" placeholder="项目名称" /><s-input id="prop-project-note" aria-label="项目备注" placeholder="项目备注" /></div>',
  }) },
  SNativeSelect:{...selected, multiple:flag("原生多选列表","单选时展开菜单选择状态。多选时按住 Ctrl 或 Command 点击列表中的多项。",{attrs:{defaultValue:"setting ? ['draft','done'] : 'draft'"}}), disabled:flag("禁用原生选择器","尝试展开列表和用键盘选择。",{attrs:{defaultValue:"'draft'"}})},
  SNumberField:{
    ...modelCases(2,8,"比较数值和格式化后的文本。"),
    stepSnapping:flag("对齐步长","输入 3 后移出焦点。步长为 5，比较是否吸附到步长刻度。",{attrs:{step:"5",min:"0"}}),
    allowInvalid:flag("允许越界草稿","输入超过 max 的值后移出焦点，比较是否保留超出范围的输入。",{attrs:{max:"10"}}),
    keepValueOnUnparsableInput:flag("解析失败时保留值","从 3 开始，输入单独的负号或小数点后移开焦点，观察是否保留原来的数值。完全清空会清除模型。",{template:'<s-number-field ATTRS v-model="amount" /><output>{{ amount }}</output>',state:{amount:"3"},attrs:{defaultValue:null}}),
    focusOnChange:flag("增减后聚焦","点击增加按钮，观察焦点是否回到数值输入框。",{observe:{selector:"input",property:"focus"}}),
    formatOptions:choose("数值格式","点击增减按钮，再移开焦点，比较普通数值、小数和人民币金额的显示。",[expr("整数","{}"),expr("两位小数","{minimumFractionDigits:2}"),expr("人民币","{style:'currency',currency:'CNY'}")],{attrs:{defaultValue:"128"}}),
    disableWheelChange:flag("滚轮修改","先聚焦输入框再滚动鼠标滚轮，对比数值是否改变。"),
    invertWheelChange:flag("滚轮方向","先聚焦输入框，向同一方向滚动，比较递增与递减。",{attrs:{disableWheelChange:"false"}}),
    startingValue:c("空值首次步进","保持输入为空并点击增加按钮，比较从哪个值开始计算。",0,20,{attrs:{defaultValue:null}}),
  },
  SPinInput:{
    ...modelCases(["0","4"],["0","4","2","7"],"比较每一格的初始字符。"),
    length:c("格数","比较可以独立聚焦的原生输入框数量。",4,6),
    type:c("文本或数字数组","输入一个字符或数字，数字模式返回数字数组。","text","number",{template:'<s-pin-input ATTRS v-model="digits" /><output>{{ JSON.stringify(digits) }}</output>',state:{digits:"[]"}}),
    otp:flag("一次性代码提示","查看格子的 autocomplete 状态。可用的短信建议由设备决定。",{observe:{selector:"input",attribute:"autocomplete"}}),
    requireComplete:flag("完整 PIN 校验","填写一位后检查表单，比较必填时是否要求全部格子填满。",{form:true,attrs:{required:"true",name:"'pin'"}}),
  },
  STagsInput:{
    ...modelCases(["设计"],["设计","审核"],"比较标签列表的初始内容。"),
    addOnPaste:flag("粘贴生成标签","粘贴 设计,审核，比较是否按分隔符直接生成标签。",{attrs:{delimiter:"','",defaultValue:"[]"}}),
    addOnTab:flag("Tab 添加标签","输入“审核”并按 Tab，比较焦点离开前是否提交标签。"),
    addOnBlur:flag("失焦添加标签","输入“审核”后点击输入框外，观察它是否成为标签。"),
    duplicate:flag("重复标签","再次输入“设计”并按回车，对比是否生成第二个同名标签。"),
    delimiter:c("粘贴分隔符","粘贴 A,B;C 后比较拆分位置。",",",";",{attrs:{addOnPaste:"true",defaultValue:"[]"}}),
    max:c("标签数量上限","逐个输入标签并按回车，比较最多能创建几项。",2,4),
    convertValue:c("转换输入值","输入 vue 再按回车，比较原文与转换后的大写标签。",expr("原文","v=>v"),expr("大写","v=>v.toUpperCase()")),
    displayValue:c("标签显示格式","比较相同模型中的标签如何显示。",expr("原文","v=>String(v)"),expr("标签前缀","v=>'#'+v")),
    removeLabel:c("移除按钮名称","查看每个标签移除按钮的可访问名称。","移除",expr("包含标签名","({value})=>'移除 '+value"),{observe:{selector:"button",attribute:"aria-label"}}),
  },
  SToggle:check,
  SToggleGroup:{
    ...selected, type:c("单选与多选","依次点击草稿和审核中；单选只保留最后一项，多选保留两项。","single","multiple",{attrs:{defaultValue:null}}),
    spacing:c("相邻按钮间距","零间距时边框相连；增加间距后每个按钮各自显示主题圆角。",0,3),
  },
  SToggleGroupItem:{value:optionValue("toggle-group")},
}

export function formRecipe(owner: string, prop: string): PropertyDemo | undefined { return formRecipes[owner]?.[prop] }
