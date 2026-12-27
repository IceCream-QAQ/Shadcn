import type { ComponentDoc } from './types'

export default {
  'config-provider': {
    exportName: 'SConfigProvider', label: '语言配置',
    description: '为一个应用或局部组件树设置语言。切换后，已挂载控件及其弹层同步更新。',
    api: [
      ['locale', 'LocaleValue', '可传地区代码、内置语言包或自定义语言包。默认使用简体中文。自定义包只需提供 name 和已有的译文，缺失条目逐项使用简体中文。'],
      ['translations', 'Partial<Translations>', '覆盖当前作用域的 Reka UI 读屏标签和播报，如 paginationLabel。组件显式提供的可访问名称优先。'],
      ['默认插槽', '插槽', '子组件继承当前配置。组件显式设置的 locale 优先，传入的文案、作用域插槽和可访问名称优先于语言包默认值。'],
    ],
  },
  watermark: {
    exportName: 'SWatermark', label: '文字水印',
    description: '在内容上重复显示身份或文档标记。用户可以继续点击链接、操作表单和滚动页面。',
    api: [
      ['text / visible', 'string / boolean', '传入水印文字，用 visible 控制水印层。默认插槽中的内容始终可以操作。'],
      ['fullscreen', 'boolean', '覆盖浏览器视口。默认覆盖组件包裹的区域。'],
      ['tileWidth / tileHeight / rotate', 'number', '设置每个重复单元的宽、高与文字旋转角度。'],
    ],
  },
  'image-viewer': {
    exportName: 'SImageViewer', label: '多图查看器',
    description: '点击缩略图查看原图。可以切图、缩放、拖动、旋转和复位，编辑模式提供移除操作。',
    api: [
      ['images / defaultImages', 'readonly ViewerImage[]', '支持 URL 或带 src、alt 和可选 key 的对象。使用 v-model:images 接收编辑结果，或用 default-images 初始化内部列表。'],
      ['open / index', 'boolean / number', '开关与从零开始的图片索引分别支持 v-model 和 default-open、default-index。左右方向键切图，Escape 关闭。'],
      ['editable / @remove', 'boolean / (event, image, index)', '默认只读。启用 editable 后可移除当前图，监听器可以用 event.preventDefault() 保留图片。'],
      ['#thumbnail', '{ image, index }', '设置缩略图按钮内的内容，按钮负责打开对应图片。'],
    ],
  },
  chart: {
    exportName: 'SChartContainer', label: '图表',
    description: '为图表系列提供颜色、图例和提示信息。示例把一组工作日访问量绘制成柱状图。',
    api: [
      ["legend / #legend / #legend-item", "boolean、top、bottom / 插槽", "legend 显示内置图例。#legend 接收整个 config，#legend-item 接收 seriesKey 和当前系列的 config。legend-props 可配置图标与渲染器。"],
      ["s-chart-tooltip-content.#item", "{ seriesKey, config, value, color }", "定制提示框每个系列的数据。"],
      ['SChartContainer.config', 'ChartConfig', '必填。以系列标识为键，配置标签以及固定颜色 color 或分主题颜色 theme。'],
      ['SChartContainer.cursor', 'boolean', '启用后，将十字指示线的线宽设为 1px。'],
      ['SChartContainer.default', '{ id, config }', '默认插槽提供当前容器的标识和系列配置，可放入 Unovis 图表。'],
    ],
    note: '配置中的 visits 系列会生成 --sv-color-visits。示例直接使用 @unovis/vue 的容器、柱形和坐标轴入口。',
  },
  progress: {
    exportName: 'SProgress', label: '进度条',
    description: '用横向填充条显示可量化任务的完成比例，例如文件上传或内容校对。',
    api: [
      ["showText / #text / status", "boolean / 作用域插槽 / 状态", "同排显示由 modelValue 和 max 推导的百分比，不确定进度显示破折号。#text 接收与自定义轨道相同的数值。status 支持 success、warning、info 和 destructive，exception 也使用错误色。"],
      ['SProgress.modelValue', 'number | null', '传入已完成的数量，默认值为 0。null 表示进度尚未确定。'],
      ['aria-label', 'string', '为进度条本身命名。使用 show-text 或 as-child 时，名称仍与 progressbar 角色位于同一元素。'],
      ['SProgress.max', 'number', '任务总量，默认值为 100。填充比例为已完成数量除以总量。'],
      ['SProgress.asChild / #default', 'boolean / 作用域插槽', '开启后可用插槽提供单个轨道元素，保留进度填充与无障碍属性。插槽可读取 modelValue、max 和 percentage；没有自定义元素时使用内置轨道。'],
      ['SProgress.getValueText', '(value, max) => string | undefined', '自定义辅助技术读取的进度文本。'],
      ['SProgress.class', 'HTMLAttributes["class"]', '调整轨道的宽度、高度或附加样式。'],
    ],
  },
  table: {
    exportName: 'STable', label: '表格',
    description: '以原生表格结构展示记录。宽表格可以在组件的外层容器中横向滚动。',
    api: [
      ["列的 width / minWidth / align / fixed", "TableColumnLayout", "宽度支持像素数或 CSS 长度，表头与单元格共用对齐方式。fixed 支持 left、right、start、end，多列固定时按实际列宽计算偏移。"],
      ["showOverflowTooltip / #overflow", "boolean / { row, column, value, rowIndex }", "只在内容被截断时提供悬停和键盘提示。默认读取单元格的实际文本，可在列或根组件传 #overflow 定制内容。配置列也可传 renderOverflow。"],
      ["stickyHeader / maxHeight", "boolean / number | string", "限定滚动区高度并固定表头。宽表的空状态在当前可见区域内居中。"],
      ["STable.data / columns", "Row[]、TableColumnOptions<Row>[]", "传入行数据，使用 columns 或 s-table-column 定义列。通过列的 children 或 #columns 生成多级表头。"],
      ["renderCell / renderOverflow", "TableCellScope<Row, Value>", "字段列按 prop 推断 value。计算列可使用 `createTableColumn<Row>()`，按 accessor 的返回值推断。"],
      ["isTableFieldCell(cell, key)", "类型守卫", "在共享的 #cell 或 #overflow 中按字段名收窄 cell.value。计算列与展示列不匹配。"],
      ["STableColumn.prop / label / sortable", "数据键、DisplayAble、boolean", "label 支持同名插槽，也可以使用 #header。sortable 生成可通过键盘操作的排序按钮。"],
      ["STableColumn.#cell / #default", "{ row, rowIndex, column, value }", "定制这一列的单元格。表格级 #cell 和 #header 可统一定制所有列。"],
      ["STable.sort / defaultSort", "TableSort | null", "使用 v-model:sort 控制排序，排序在行数据的副本上进行。"],
      ["STable.caption / #caption / #empty", "DisplayAble、插槽", "设置表格说明和空状态。#footer 接收排序后的 rows 和 columnCount，可放置原生 tr、th、td。"],
      ["STable.cellSpan", "(scope) => { rowspan?, colspan? }", "数据模式下指定跨度，返回 0 的单元格会跳过。手写布局可在 Table 默认插槽中使用原生 thead、tbody 和 tfoot。"],
    ],
  },
  'data-table': {
    exportName: 'SDataTable', label: '数据表格',
    description: '将 TanStack Table 的列定义和行模型渲染成表格。试着输入姓名，查看结果和空状态。',
    api: [
      ['SDataTable.data / columns', 'Row[] / TableColumnOptions<Row>[]', '普通数据与 Table 共用字段列、createTableColumn 计算列和 STableColumn 声明。'],
      ['SDataTable.table', 'Table<TFeatures, TData>', '使用已有表实例时传入 TanStack Vue Table v9 的 useTable() 结果。'],
      ['columnDef.meta / #overflow', 'TableColumnLayout / 作用域插槽', '表实例可在列的 meta 指定宽度、对齐、固定侧和截断提示。启用 TanStack 列尺寸、固定或可见性功能后，渲染跟随实例状态。'],
      ['SDataTable.empty', 'slot', '当当前行模型没有记录时，显示该插槽的内容。'],
      ['columnDef.header / cell', 'ColumnDef', '由表实例提供表头与单元格的渲染定义，SDataTable 使用 FlexRender 展示。'],
    ],
    note: '在 setup 中创建表实例。通过 data 的 getter 传入筛选后的数据，查询结果会随输入更新。',
  },
  'aspect-ratio': {
    exportName: 'SAspectRatio', label: '宽高比',
    description: '根据容器宽度为封面、视频或画布预留固定比例的空间。',
    api: [
      ['SAspectRatio.ratio', 'number', '宽度与高度的比值，默认为 1。宽屏画幅可传入 16 / 9。'],
      ['SAspectRatio.default', '{ aspect: number }', '提供按百分比计算的高度占比，内容会渲染到固定比例的区域内。'],
    ],
  },
  avatar: {
    exportName: 'SAvatar', label: '头像',
    description: '通过图片或姓名首字标识用户。图片资源尚未加载时，可以显示回退内容。',
    api: [
      ['SAvatar.src / alt / #fallback', '图片属性、插槽', '设置头像链接和替代文本。加载中或加载失败时显示 fallback 属性或插槽。'],
      ["imageProps / @loading-status-change", "图片属性 / 事件", "向图片传入 referrerPolicy、crossOrigin 等属性，并监听加载状态。"],
      ["delayMs", "number", "延迟显示回退内容的毫秒数，可减少快速加载时的闪动。"],
    ],
  },
  badge: {
    exportName: 'SBadge', label: '徽标',
    description: '用短标签标记记录的状态或类别，可通过变体区分草稿、已发布和失败。',
    api: [
      ["variant", "success | warning | info", "使用成功、警告、信息配色。每组背景与文字分别使用对应的 --sv-* 和 --sv-*-foreground 主题变量。"],
      ['SBadge.variant', '"default" | "secondary" | "destructive" | "outline"', '选择徽标的配色与边框，默认使用 default。'],
      ['SBadge.asChild', 'boolean', '将徽标的属性与样式传给唯一子元素，例如作为标签链接的 a 元素。'],
      ['badgeVariants()', 'variant → string', '按给定的变体返回徽标的命名空间类名。'],
    ],
  },
  card: {
    exportName: 'SCard', label: '卡片',
    description: '将标题、说明、正文和操作组成一个内容单元，适合资料摘要或阅读清单。',
    api: [
      ['title / description', 'RenderContent', '设置标题与说明，也可使用 #title 和 #description。标题渲染为 h3。'],
      ['#actions / #footer', 'slot', '分别放置标题旁的操作和卡片底部内容，也可传入同名渲染属性。'],
      ['#header', 'slot', '自定义头部标题和说明，右侧仍可放置 #actions。也接受 header 属性。'],
      ['#content', 'slot', '设置正文。默认插槽也会作为正文。'],
    ],
  },
  carousel: {
    exportName: 'SCarousel', label: '轮播',
    description: '在同一区域浏览一组连续内容，可以拖动切换，也可以使用前后按钮或方向键。',
    api: [
      ['SCarousel.orientation', '"horizontal" | "vertical"', '默认为 horizontal。垂直模式使用上下方向键切换。'],
      ['SCarousel.opts', 'Embla 选项', '传入 loop、align 等轮播选项。'],
      ['SCarousel.@init-api', '(api: CarouselApi) => void', '挂载并初始化后获取 Embla 实例。'],
      ['items / s-carousel-item', 'PanelItem[] / 子组件', '每个条目形成一个幻灯片。默认插槽放内容，数据写法可在根组件用 #item 定制。'],
      ['index / defaultIndex', 'number', '受控或非受控的当前索引，从零开始。'],
      ['#prev / #next / controls', '插槽 / boolean', '更换前后按钮内容，或隐藏内置按钮。'],
    ],
    note: '前后按钮默认定位在内容区两侧，示例的外部宽度为两个按钮预留了空间。',
  },
  empty: {
    exportName: 'SEmpty', label: '空状态',
    description: '没有记录时，用图标和文字说明当前状态，并给用户一个可执行的操作。',
    api: [
      ['title / description', 'RenderContent', '提供空状态标题与说明，分别支持 #title 和 #description。'],
      ['#icon / mediaVariant', '插槽 / 外观', '放置提示图标，也可传入 icon 属性。media-variant="icon" 会给图标加上背景。'],
      ['#action', 'slot', '放置创建、重试等操作，也接受 action 渲染属性。'],
    ],
  },
  item: {
    exportName: 'SItem', label: '列表项',
    description: '在一行中组织图标、标题、说明和操作，适合文件列表和设置项。',
    api: [
      ['SItem.variant', '"default" | "outline" | "muted"', '决定行背景与边框，默认值为 default。'],
      ['SItem.size', '"default" | "sm"', '控制内边距和子元素间隔。'],
      ['title / description', 'RenderContent', '设置条目标题与说明，同名插槽可以定制渲染。'],
      ['mediaVariant', '"default" | "icon" | "image"', '设置 #media 区域的尺寸和图片裁剪方式。'],
      ['#header / #media / #content / #actions / #footer', 'slot', '定制上下区域、媒体、正文和操作。每个区域也接受同名渲染属性。'],
    ],
    note: '用 as="a" 和 href 可将带插槽的条目渲染成链接。as-child 会将条目属性交给默认插槽里的单个根元素，由该元素安排完整内容。',
  },
  kbd: {
    exportName: 'SKbd', label: '按键',
    description: '用键帽显示单个按键，或通过 keys 展示组合快捷键。',
    api: [
      ['SKbd.default', 'slot', '单个按键的名称、符号或图标，渲染为原生 kbd。'],
      ["keys / #key / #separator", "DisplayAble[] / 插槽", "keys 按顺序绘制组合键，separator 属性或 #separator 插槽可更换连接符。"],
    ],
    note: '实际快捷键由应用的键盘事件处理逻辑绑定。',
  },
  separator: {
    exportName: 'SSeparator', label: '分隔线',
    description: '在线性排列的信息之间划分区域，支持水平和垂直方向。',
    api: [
      ['SSeparator.orientation', '"horizontal" | "vertical"', '默认水平，垂直分隔线取父容器高度。'],
      ['SSeparator.decorative', 'boolean', '默认为 true。设为 false 时会向辅助技术提供 separator 语义。'],
    ],
  },
  skeleton: {
    exportName: 'SSkeleton', label: '骨架屏',
    description: '在数据到达前预留正文或头像的位置，减小内容出现时的布局变化。',
    api: [
      ['SSkeleton.class', 'HTMLAttributes["class"]', '设置占位块的宽高与形状。组件提供圆角、底色和脉冲动效。'],
      ['aria-busy', '原生 ARIA 属性', '在加载中的内容容器标记忙碌状态，数据就绪后切换到实际内容。'],
    ],
  },
  spinner: {
    exportName: 'SSpinner', label: '加载指示器',
    description: '用旋转图标提示后台任务正在进行，适合无法预估完成比例的操作。',
    api: [
      ["SLoadingMask.loading / text / #text", "boolean / DisplayAble / 插槽", "包裹区域后通过 loading 控制遮罩。加载期间内容保留在 DOM，并暂停鼠标和键盘交互。单独放在定位容器中时可作为绝对定位遮罩。按钮提交可直接使用 SButton.loading。"],
      ['SSpinner.class', 'HTMLAttributes["class"]', '追加图标的尺寸或颜色类。默认大小为 1rem。'],
      ['SSpinner.aria-label', 'string', '覆盖自带的 Loading 标签。旁边已有可朗读文本时，可将图标设为 aria-hidden。'],
    ],
  },
  attachment: {
    exportName: 'SAttachment', label: '附件',
    description: '展示附件的文件名、类型和处理状态。可点击整条附件打开预览。',
    api: [
      ['SAttachment.state', '"idle" | "uploading" | "processing" | "error" | "done"', '根据业务状态改变边框和标题样式，默认为 done。'],
      ['SAttachment.size', '"default" | "sm" | "xs"', '控制附件行和预览媒体的尺寸。'],
      ['SAttachment.orientation', '"horizontal" | "vertical"', '默认为横向，纵向适用于缩略图。'],
      ['title / description / media / actions', 'RenderContent<AttachmentSlotProps>', '支持文本、VNode、组件和渲染函数。同名插槽优先，插槽与渲染函数都能读取 { state }。'],
      ['mediaVariant', '"icon" | "image"', '控制 #media 的图标或缩略图样式。'],
      ['previewable / @preview', 'boolean / (event: MouseEvent) => void', '启用整条预览按钮，点击或用键盘激活时触发 preview。操作区的按钮独立响应。'],
      ['previewProps', '原生按钮属性', '把 aria-label、aria-expanded、aria-controls 或 disabled 等属性交给预览按钮。'],
    ],
  },
  bubble: {
    exportName: 'SBubble', label: '消息气泡',
    description: '按照发送方区分气泡的对齐方式和外观，可单独显示回应。',
    api: [
      ['SBubble.default / #reactions', 'slot', '直接写入气泡正文。用 reactions-side 和 reactions-align 调整回应区。'],
      ['SBubble.align', '"start" | "end"', '默认为 start。end 可以在纵向布局中将气泡靠末端排列。'],
      ['SBubble.variant', 'BubbleVariants["variant"]', '支持 default、secondary、muted、tinted、outline、ghost 和 destructive。'],
      ["as / asChild", "PrimitiveProps", "在气泡根指定渲染元素，默认插槽承载正文。"],
      ["reactionsSide / reactionsAlign", "位置", "设置回应区域的上下位置和对齐方式。"],
    ],
  },
  'code-block': {
    exportName: 'SCodeBlock', label: '代码块',
    description: '并排展示文件名和复制按钮，支持行号、换行以及逐行渲染。',
    api: [
      ['SCodeBlock.#header / #title / #actions / #footer', 'slot', '可用 title 设置文件名，#actions 放复制按钮，#header 可自定义整个标题栏。'],
      ["code / lines / #line / #token", "string / CodeBlockLineInput[] / 插槽", "code 提供原始代码；lines 可传文本、含 variant 的行或高亮 token 序列，可逐行、逐 token 定制。"],
      ["highlightCode / useHighlightedCode", "高亮工具", "普通代码块直接传 code。需要语法高亮时，按需导入高亮工具，将结果传给 lines。"],
      ["lineNumbers", "boolean", "开启后显示行号。"],
      ["startLine", "number", "首行行号，默认为 1。"],
      ["wrap", "boolean", "允许长行折行。"],
      ['SCodeBlockCopyButton.value', 'string', '必填。传入需要复制的原始代码。'],
      ['SCodeBlockCopyButton.aria-label', 'string', '自定义名称在复制成功后保持不变。省略时名称随语言和复制状态更新，读屏提示使用当前语言。'],
    ],
  },
  marker: {
    exportName: 'SMarker', label: '内容标记',
    description: '为时间线或消息流插入日期、阶段或其他分组说明。',
    api: [
      ['SMarker.default / #icon', 'slot', '默认插槽显示分组说明，装饰图标放入 #icon。'],
      ['SMarker.variant', '"default" | "separator" | "border"', 'separator 在文字两侧添加分隔线，border 为整行添加下边框。'],
    ],
  },
  message: {
    exportName: 'SMessage', label: '消息',
    description: '把发件人、头像、内容和时间组成一条消息，正文中可嵌入气泡或附件。',
    api: [
      ['SMessage.#avatar / #header / #footer', 'slot', '分别放置头像、发送者信息与时间。默认插槽中的正文使用消息内容布局。'],
      ['SMessage.align', '"start" | "end"', '控制消息对齐，默认为 start。'],
    ],
  },
  'message-scroller': {
    exportName: 'SMessageScroller', label: '消息滚动区',
    description: '在限定高度内浏览连续消息。到达列表末尾时，可自动跟随新消息。',
    api: [
      ["autoScroll / v-model:scroll-position", "boolean / 滚动位置", "在末尾跟随新增消息。可控制滚动位置或设置 default-scroll-position。"],
      ["viewportProps / contentProps", "对象", "可向内部视口、消息列表设置 class 和无障碍属性。preserve-scroll-on-prepend 默认开启。"],
      ["showScrollButton / #controls", "boolean / 插槽", "启用内置跳转按钮，或从插槽取 scrollToStart、scrollToEnd、scrollToMessage 和 scrollable。"],
      ['SMessageScrollerItem.messageId', 'string', '标识消息，供定位和可见性查询使用。'],
      ['SMessageScrollerButton.direction', '"start" | "end"', '决定跳到列表开头还是末尾，默认 end。'],
    ],
    note: '给滚动区设置高度即可使用。按钮位于滚动区外时，用同一个 MessageScrollerProvider 包裹两者，并在 Provider 上绑定滚动状态。',
  },
  questionnaire: {
    exportName: 'SQuestionnaire', label: '分步问卷',
    description: '用具名问题收集选择或文本回答，可逐步导航、标记必填项并提交表单。',
    api: [
      ["SQuestionnaire.items / default", "题目数组、声明式题目", "可配置 items 或直接放 s-questionnaire-item，根组件自动安排进度和操作按钮。"],
      ["SQuestionnaire.v-model:item / defaultItem", "string", "按题目 name 控制或初始化当前题。shortcuts 可选 letters 或 numbers。"],
      ["SQuestionnaireItem.title / description / error", "DisplayAble、同名插槽", "设置题目、说明和错误信息。name 是表单字段名，required 阻止未回答时前进。"],
      ["SQuestionnaireItem.choices / #input", "选项数组、输入插槽", "可直接声明 s-questionnaire-choice 或 s-questionnaire-input。纯文本题可直接用 inputProps。给含选项的题目同时传入 inputProps 会追加自由输入答案；需要多个输入或特定顺序时可显式声明。"],
      ["SQuestionnaireChoice.label / description", "DisplayAble、同名插槽", "默认插槽也可作为选项标签。v-model:checked 和 default-checked 可控制或初始化该答案。"],
      ["SQuestionnaire.#progress / #actions", "作用域插槽", "提供 current、total、first、last、canSkip 和 previous()、next()、skip()、submit()。可单独用 previous-label、next-label、skip-label、submit-label 属性或同名插槽改写按钮。"],
      ["SQuestionnaire.@submit", "(event: Event) => void", "通过校验后用 FormData 从原生表单读取答案，多选题按同一 name 提交多个值。"],
    ],
  },
  trace: {
    exportName: 'STrace', label: '执行记录',
    description: '显示任务步骤及其执行状态，可将详细输出放进折叠区域。',
    api: [
      ['STraceLine.#icon / #title / #description', 'slot', '按行定制图标、标题和附注，可用同名属性传文本或渲染函数。'],
      ['STraceLine.status', '"running" | "error" | "pending"', '为进行中、失败或等待中的步骤设置外观，普通完成行可省略。'],
      ["s-trace-line.open / defaultOpen", "boolean", "通过 v-model:open 控制详情或使用 default-open 指定初始状态。"],
      ["s-trace-line.details / #details", "RenderContent / { open }", "提供详情即生成可操作的展开按钮和内容区。多行共享的折叠区域可使用 Collapsible。"],
    ],
  },
  typography: {
    exportName: 'STypography', label: '文字排版',
    description: '通过变体同时选择文字的语义元素和排版样式，适合标题、正文、引用与行内代码。',
    api: [
      ['STypography.variant', 'TypographyVariant', '默认 p。可选 h1 至 h4、p、blockquote、list、code、lead、large、small、muted 或 table。'],
      ['STypography.default', 'slot', '传入文本或符合当前语义元素的子节点。list 变体可传入 li。'],
      ['STypography.class', 'HTMLAttributes["class"]', '追加间距、对齐或项目自定义排版类。'],
    ],
  },
} satisfies Record<string, ComponentDoc>
