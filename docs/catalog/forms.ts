import type { ComponentDoc } from "./types"

export default {
  button: {
    exportName: "SButton", label: "按钮",
    description: "用于保存、提交、取消等即时操作。通过外观与尺寸区分同一页面上的主要和次要操作。",
    api: [
      ["SButton.variant", 'ButtonVariants["variant"]', "默认使用 default，可选 destructive、outline、secondary、ghost 或 link。"],
      ["SButton.size", 'ButtonVariants["size"]', "Nova 默认按钮高 2rem。文字按钮还提供 xs、sm、lg，图标按钮提供 icon 及三个对应尺寸。"],
      ["SButton.asChild", "boolean", "将行为与样式交给唯一的子元素，适合让链接保留其原生导航语义。"],
      ["SButton.disabled", "boolean", "使用默认 button 元素时，禁用鼠标和键盘激活。"],
    ],
    note: "在表单内显式设置 type，使用 submit 提交表单，使用 button 执行局部操作。",
  },
  "button-group": {
    exportName: "SButtonGroup", label: "按钮组",
    description: "把缩放、翻页等紧密相关的操作并排或垂直排列，共用连续的外边框。",
    api: [
      ["SButtonGroup.orientation", '"horizontal" | "vertical"', "默认横向排列。垂直排列会相应调整子项的边框和圆角。"],
      ["SButtonGroupText", "组件", "在组内显示缩放比例、页码或固定前缀。"],
      ["SButtonGroupSeparator.orientation", '"horizontal" | "vertical"', "分隔线默认为垂直方向，可放在相邻操作之间。"],
    ],
    note: "每个 SButton 独立处理点击和禁用状态。为整组设置 aria-label，可概括这些按钮共同控制的对象。",
  },
  checkbox: {
    exportName: "SCheckbox", label: "复选框",
    description: "让用户勾选独立选项，也可使用部分选中状态表示列表中只有部分项目被勾选。",
    api: [
      ["SCheckbox.v-model", 'boolean | "indeterminate" | null', "绑定选中状态。默认布尔含义为 true 选中、false 未选中。"],
      ["SCheckbox.defaultValue", 'boolean | "indeterminate"', "设置初始状态，适合让组件自行维护后续变更。"],
      ["SCheckbox.value", "AcceptableValue", "设置随原生表单提交的值，与 name 一起使用，默认值为 on。"],
      ["SCheckbox.#default", "插槽", "自定义指示器内容，例如为部分选中状态绘制横线。"],
    ],
  },
  combobox: {
    exportName: "SCombobox", label: "可搜索选择框",
    description: "在弹层里输入关键字筛选候选项，然后用鼠标或键盘选择一个值。",
    api: [
      ["SCombobox.#option / renderOption", "{ option }", "数据模式下定制选项内容，option.label 用于筛选。"],
      ["SCombobox.v-model", "AcceptableValue | AcceptableValue[]", "绑定当前选择。启用 multiple 后以数组保存多个值。"],
      ["SCombobox.by", "string | 比较函数", "当选项是对象时，可按稳定属性或比较函数判断两个选项是否相同。"],
      ["SCombobox.v-model:open", "boolean", "读取或控制候选列表的开关。"],
      ["SComboboxItem.value", "AcceptableValue", "选中后写入模型的值，默认按选项的文本内容进行过滤。"],
      ["SComboboxEmpty", "组件", "放在 SComboboxList 内，在过滤结果为空时展示提示。"],
    ],
  },
  field: {
    exportName: "SField", label: "表单字段",
    description: "将标签、控件、说明和错误提示排为一个字段，适合自己维护输入值与校验逻辑。",
    api: [
      ["SField.label / description / error", "内容属性或同名插槽", "默认插槽放一个控件。组件会关联标签、说明与错误信息，可用 control-id 指定控件 ID。"],
      ["SField.orientation", '"vertical" | "horizontal" | "responsive"', "默认纵向排列。responsive 会根据 SFieldGroup 的容器宽度切换布局。"],
      ["SField.data-invalid", "boolean", "标记字段的错误状态，控件可同时设置 aria-invalid。"],
      ["SFieldLabel.for", "string", "关联控件的 id，使点击标签能够聚焦或切换对应控件。"],
      ["SFieldError.errors", "错误信息数组", "接受字符串、带 message 的对象和 undefined，按消息去重后展示。默认插槽可覆盖消息。"],
    ],
  },
  form: {
    exportName: "SForm", label: "校验表单",
    description: "将字段值、校验规则、错误提示和提交流程交给 VeeValidate 管理。",
    api: [
      ["SFormField.#label / #description / #error", "字段作用域插槽", "默认插槽接收 componentField。#error 在校验失败时接收 message。"],
      ['SForm.modelValue / defaultValue', 'Record<string, unknown>', '可绑定整份表单。initialValues 与字段自身的默认值也可用于初始化。'],
      ["SForm.initialValues", "Record<string, unknown>", "按字段名提供初始值。"],
      ["SForm.@submit", "SubmissionHandler", "通过校验后接收表单值，适合在此保存数据。"],
      ["SFormField.name", "string", "字段在表单值中的键。rules 可接收校验函数，返回 true 表示通过，返回字符串显示错误原因。"],
      ["SFormField.#default", "{ componentField, … }", "把 componentField 绑定到支持 v-model 的输入组件，同步值和交互事件。"],
      ["SFormControl / SFormMessage", "组件", "在 SFormItem 中包裹输入控件并渲染该字段的错误。SFormLabel 与 SFormDescription 使用同一组无障碍标识。"],
    ],
  },
  input: {
    exportName: "SInput", label: "单行输入框",
    description: "输入邮箱、名称、搜索词等单行内容，保留浏览器原生输入行为。",
    api: [
      ["SInput.v-model", "string | number", "绑定输入值，编辑时触发 update:modelValue。"],
      ["SInput.defaultValue", "string | number", "设置初始输入内容。"],
      ["SInput.type", "HTMLInputElement.type", "支持 email、search、password 等原生类型，默认按文本输入处理。"],
      ["SInput.aria-invalid", "boolean", "将校验结果传给辅助技术，并切换错误边框样式。"],
    ],
  },
  "input-group": {
    exportName: "SInputGroup", label: "组合输入框",
    description: "将文本框与前缀、后缀或清除按钮组合到同一输入边框中。",
    api: [
      ["SInputGroup.#prefix / #suffix / #top / #bottom", "slot", "默认生成输入框，直接在根上绑定 v-model，input-props 透传给输入框。默认插槽可以替换控件。"],
      ["SInputGroupInput / SInputGroupTextarea", "组件", "分别渲染单行和多行控件，可在具体控件上使用 v-model。"],
      ["SInputGroupAddon.align", '"inline-start" | "inline-end" | "block-start" | "block-end"', "默认 inline-start。使用 block-start 或 block-end 可把附件置于控件上方或下方。"],
      ["SInputGroupButton.size", '"xs" | "sm" | "icon-xs" | "icon-sm"', "按钮默认大小为 xs，默认外观为 ghost。"],
      ["SInputGroupText", "组件", "用于协议、单位等随输入框显示的文字。点击附件的非按钮区域会聚焦输入控件。"],
    ],
  },
  "input-otp": {
    exportName: "SInputOtp", label: "验证码输入框",
    description: "用一个输入框接收整串验证码，并用独立格子呈现每一位字符。",
    api: [
      ["SInputOtp.#cell", "{ index, char, isActive, … }", "按 maxlength 生成字符格。插槽定制格内字符，保留光标与完整验证码输入。"],
      ["SInputOtp.maxlength", "number", "必填。限制验证码的总字符数，示例中渲染六个格子。"],
      ["SInputOtp.pattern", "string", "设置允许的格式。与 numeric 输入模式配合时，可用 ^[0-9]*$ 限制为数字。"],
      ["SInputOtpSlot.index", "number", "当前格在整串验证码中的索引，从 0 开始。分组后仍连续编号。"],
      ["SInputOtp.@input", "(value: string) => void", "每次有效输入时接收整串新值，可据此更新长度提示。"],
      ["SInputOtp.@complete", "(value: string) => void", "输入长度从未满变为 maxlength 时触发。"],
    ],
  },
  label: {
    exportName: "SLabel", label: "控件标签",
    description: "为输入框、开关或复选框提供可见名称，也为辅助技术建立名称关联。",
    api: [
      ["SLabel.for", "string", "与目标控件的 id 一致，点击文字即可激活目标控件。"],
      ["SLabel.#default", "插槽", "放入能明确说明用途的文字，例如“工作邮箱”或“订阅更新”。"],
    ],
    note: "可使用 Vue 的 useId() 为每个组件实例生成标识，同一示例多次渲染时也能正确关联。",
  },
  "native-select": {
    exportName: "SNativeSelect", label: "原生选择框",
    description: "使用平台自带的下拉选项和移动端选择界面，适合简短、固定的选项列表。",
    api: [
      ["SNativeSelect.v-model", "AcceptableValue | AcceptableValue[]", "绑定原生 select 的值。"],
      ["SNativeSelect.name", "string", "传递给原生 select，表单提交时作为字段名。"],
      ["SNativeSelectOption.value", "选项值", "传递给原生 option。默认插槽中的文字用于展示。"],
      ["SNativeSelectOptGroup.label", "string", "使用原生 optgroup 为一组相关选项命名。"],
    ],
  },
  "number-field": {
    exportName: "SNumberField", label: "数值输入框",
    description: "通过直接输入、键盘方向键或加减按钮调整数值，适合数量、步长和限额设置。",
    api: [
      ["SNumberField.#decrement / #increment", "slot", "默认生成输入框与加减按钮。插槽可更换按钮图标，input-props 可设置输入框的可访问名称。"],
      ["SNumberField.v-model", "number | null | undefined", "正常输入为数值，清空控件时会发出 undefined。"],
      ["SNumberField.min / max", "number", "限定两个端点，加减按钮到达相应边界时会禁用。"],
      ["SNumberField.step", "number", "每次增减的步长，默认为 1。"],
      ["SNumberField.formatOptions", "Intl.NumberFormatOptions", "结合 locale 设置小数、百分比或货币格式。"],
    ],
  },
  "pin-input": {
    exportName: "SPinInput", label: "分格 PIN 输入",
    description: "将短代码拆为多个独立输入格，逐格移动焦点并支持遮挡字符。",
    api: [
      ["SPinInput.length / #cell", "number、{ index, char }", "默认生成四位输入框。#cell 装饰每位字符，mask 开启时 char 返回掩码。"],
      ["SPinInput.type", '"text" | "number"', "默认 text。文本模式绑定 string[]，数字模式绑定 (number | undefined)[]。"],
      ["SPinInput.mask", "boolean", "隐藏输入格中字符的可读内容，适合填写 PIN。"],
      ["SPinInput.otp", "boolean", "默认 true，允许浏览器识别一次性验证码。"],
      ["SPinInputSlot.index", "number", "必填，从 0 开始标识每个输入格的位置。"],
      ["SPinInput.@complete", "(value) => void", "所有已挂载的输入格都填好时触发，回传相应类型的数组。"],
    ],
  },
  "radio-group": {
    exportName: "SRadioGroup", label: "单选组",
    description: "同时展示若干互斥选项，用户选择一个值，其余选项保持可见。",
    api: [
      ["SRadioGroup.v-model", "AcceptableValue", "绑定选中项的值。"],
      ["SRadioGroupItem.value", "AcceptableValue", "每个选项都需要能够与其他项区分的值。"],
      ["SRadioGroup.orientation", '"horizontal" | "vertical"', "指定组的方向，配合键盘方向键导航。"],
      ["SRadioGroup.loop", "boolean", "默认 true，键盘焦点可以从末项回到首项。"],
    ],
  },
  select: {
    exportName: "SSelect", label: "下拉选择框",
    description: "在自定义下拉列表中选择一个选项，收起后由触发器显示当前值。",
    api: [
      ['SSelect.options', 'readonly SelectOption[]', '传入选项数组，或直接在默认插槽内声明 SSelectItem。'],
      ['SSelect.renderOption / #option', '{ option }', '自定义选项内容，支持注册组件、VNode 和渲染函数。'],
      ["SSelect.v-model", "AcceptableValue | AcceptableValue[]", "绑定选中的值，multiple 模式使用数组。"],
      ["SSelect.v-model:open", "boolean", "控制下拉层的打开状态。"],
      ["SSelectTrigger.size", '"default" | "sm"', "默认使用 default 高度，可用 sm 放入紧凑的工具栏。"],
      ["SSelectValue.placeholder", "string", "没有选中值时在触发器中显示的提示。"],
      ["SSelectItem.value", "AcceptableValue", "选择该项时写入模型的值。"],
    ],
  },
  slider: {
    exportName: "SSlider", label: "滑块",
    description: "拖动或用键盘调整连续数值。数组中有两个数值时会显示两个滑块把手。",
    api: [
      ["SSlider.v-model", "number[]", "按把手顺序保存数值，单个把手同样使用数组。默认初始值为 [0]。"],
      ["SSlider.min / max", "number", "默认取值区间为 0 至 100。"],
      ["SSlider.step", "number", "每次可移动的最小刻度，默认为 1。"],
      ["SSlider.@valueCommit", "(values: number[]) => void", "一次调整提交后触发，适合保存最终值。"],
    ],
  },
  switch: {
    exportName: "SSwitch", label: "开关",
    description: "立即启用或关闭一项设置，适合自动保存、提醒和可见性等二元选择。",
    api: [
      ["SSwitch.v-model", "boolean | null", "绑定当前开关，使用默认布尔值时 true 表示开启。"],
      ["SSwitch.defaultValue", "boolean", "设置非受控模式的初始开关状态。"],
      ["SSwitch.disabled", "boolean", "禁用切换，仍保留当前状态的外观。"],
      ["SSwitch.#thumb", "插槽", "用于在可移动的圆点中添加图标等内容。"],
    ],
  },
  "tags-input": {
    exportName: "STagsInput", label: "标签输入框",
    description: "输入多个标签，按回车提交新标签，也可逐个删除已有标签。",
    api: [
      ["STagsInput.#tag / inputProps", "{ value, index }、输入属性", "按当前值生成标签、删除按钮和输入框。#tag 定制文字，input-props 设置输入提示。"],
      ["STagsInput.v-model", "标签值数组", "默认存储字符串数组，新增和删除都会更新模型。"],
      ["STagsInput.max", "number", "限制最多可添加的标签数，0 表示无限制。"],
      ["STagsInput.delimiter", "string | RegExp", "定义拆分多个值的分隔符，默认为英文逗号。add-on-paste 可启用粘贴拆分。"],
      ["STagsInputItem.value", "标签值", "标识当前已有标签。在项内组合 STagsInputItemText 和 STagsInputItemDelete。"],
    ],
  },
  textarea: {
    exportName: "STextarea", label: "多行输入框",
    description: "编辑多行备注、摘要和说明，使用 v-model 读取当前文本。",
    api: [
      ["STextarea.v-model", "string | number", "绑定当前值，输入时触发 update:modelValue。"],
      ["STextarea.defaultValue", "string | number", "提供初始内容。"],
      ["STextarea.rows", "number", "传递给原生 textarea，设置期望的文本行数。"],
      ["STextarea.maxlength", "number", "使用浏览器原生长度限制，可结合当前字符串长度显示计数。"],
    ],
  },
  toggle: {
    exportName: "SToggle", label: "切换按钮",
    description: "让单个工具按钮保留按下状态，适合加粗、斜体等可独立切换的操作。",
    api: [
      ["SToggle.v-model", "boolean | null", "true 表示已按下，再次激活会取消。"],
      ["SToggle.variant", '"default" | "outline"', "默认使用 default，outline 增加边框。"],
      ["SToggle.size", '"default" | "sm" | "lg"', "控制按钮高度和内边距。"],
    ],
  },
  "toggle-group": {
    exportName: "SToggleGroup", label: "切换按钮组",
    description: "以紧凑的一排按钮表达单选或多选，例如提醒日期、对齐方式或显示模式。",
    api: [
      ["SToggleGroup.type", '"single" | "multiple"', "决定组内是单选还是多选。"],
      ["SToggleGroup.v-model", "AcceptableValue | AcceptableValue[]", "单选模式使用单个值，多选模式使用数组。"],
      ["SToggleGroupItem.value", "AcceptableValue", "记录到组模型中的标识。"],
      ["SToggleGroup.spacing", "number", "使用组件库的间距刻度指定项目间隔，默认为 0。"],
    ],
  },
  calendar: {
    exportName: "SCalendar", label: "日历",
    description: "在月视图中选择日期，可直接翻月或通过年月菜单快速跳转。",
    api: [
      ["SCalendar.#day", "{ day, month, dayValue, selected, … }", "在原有日期按钮内定制内容，dayValue 是本地化的日期数字。"],
      ["SCalendar.v-model", "DateValue | DateValue[] | null", "单选时绑定一个日期，开启 multiple 可选择多个日期。清空选中值时会发出 undefined。"],
      ["SCalendar.layout", '"month-and-year" | "month-only" | "year-only"', "选择标题中的月份和年份下拉控件。省略时显示普通月份标题。"],
      ["SCalendar.minValue / maxValue", "DateValue", "限制可选的最早与最晚日期。"],
      ["SCalendar.locale", "string", "控制月份标题和星期的本地化格式，例如 zh-CN。"],
    ],
    note: "DateValue 来自 @internationalized/date，使用 shallowRef 可以保留日期对象的原始类型。",
  },
  "range-calendar": {
    exportName: "SRangeCalendar", label: "区间日历",
    description: "在日历上依次选择开始和结束日期，适合行程或报表周期。",
    api: [
      ["SRangeCalendar.#day", "{ day, dayValue, selectionStart, selectionEnd, … }", "可标记起止日期。#calendar-heading 和前后翻月图标插槽可定制表头。"],
      ["SRangeCalendar.v-model", "DateRange | null", "绑定含 start、end 的区间对象，每个端点为 DateValue 或 undefined。"],
      ["SRangeCalendar.numberOfMonths", "number", "控制同时显示多少个月，默认显示一个月。"],
      ["SRangeCalendar.minValue / maxValue", "DateValue", "限制区间端点的可选日期。"],
      ["SRangeCalendar.locale", "string", "设置本地化月份和星期格式。"],
    ],
    note: "DateRange 类型由 reka-ui 导出，日期对象由 @internationalized/date 提供。",
  },
  "date-picker": {
    exportName: "SDatePicker", label: "日期选择器",
    description: "从按钮打开日历，选择完成后关闭弹层，并按指定地区格式显示日期。",
    api: [
      ["SDatePicker.v-model", "DateValue | undefined", "绑定单个日期。按钮默认显示本地化的长日期。"],
      ["SDatePicker.v-model:open", "boolean", "控制弹层显隐，默认关闭。"],
      ["SDatePicker.locale / placeholder", "string", "默认地区为 en-US，空值文案为 Pick a date，可以分别覆盖。"],
      ["SDatePicker.minValue / maxValue", "DateValue", "传递给内部 SCalendar，限制可选范围。"],
      ["SDatePicker.#default", "{ value: DateValue | undefined }", "自定义触发按钮内的文字，插槽接收当前日期。"],
    ],
  },
} satisfies Record<string, ComponentDoc>
