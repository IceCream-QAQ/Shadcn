import type { ComponentDoc } from './types'

export default {
  chart: {
    exportName: 'SChartContainer', label: '图表',
    description: '为图表系列提供颜色、图例和提示信息。示例把一组工作日访问量绘制成柱状图。',
    api: [
      ['SChartLegendContent.#item / SChartTooltipContent.#item', '作用域插槽', '图例项接收 seriesKey、config。提示项还接收 value、color。也可传 render-item。'],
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
      ['SProgress.modelValue', 'number | null', '默认值为 0。将完成比例换算成 0 到 100 之间的数值作为显示进度。'],
      ['SProgress.getValueText', '(value, max) => string | undefined', '自定义辅助技术读取的进度文本。'],
      ['SProgress.class', 'HTMLAttributes["class"]', '调整轨道的宽度、高度或附加样式。'],
    ],
  },
  table: {
    exportName: 'STable', label: '表格',
    description: '以原生表格结构展示记录。宽表格可以在组件的外层容器中横向滚动。',
    api: [
      ['STable.data / columns', 'Row[] / TableColumnOptions<Row>[]', '也可用 STableColumn 的 prop、label 和作用域插槽声明列。'],
      ['STable.sort / defaultSort', 'TableSort | null', '可排序列通过 v-model:sort 绑定排序，内部排序保留原数组。'],
      ['STableHead / STableCell', 'th / td', '在 STableRow 中分别渲染表头和数据单元格。'],
      ['STableCaption.default', 'slot', '填写表格说明，默认显示在表格下方。'],
      ['STableEmpty.colspan', 'number', '空状态行的跨度，默认值为 1。可设为当前显示的列数。'],
    ],
  },
  'data-table': {
    exportName: 'SDataTable', label: '数据表格',
    description: '将 TanStack Table 的列定义和行模型渲染成表格。试着输入姓名，查看结果和空状态。',
    api: [
      ['SDataTable.data / columns', 'Row[] / TableColumnOptions<Row>[]', '普通数据可以直接传入，也可以在默认插槽中声明 STableColumn。'],
      ['SDataTable.table', 'Table<TFeatures, TData>', '使用已有表实例时传入 TanStack Vue Table v9 的 useTable() 结果。'],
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
      ['SAvatarImage.src', 'string', '必填的头像地址。用 alt 描述需要朗读的图片内容。'],
      ['SAvatarFallback.delayMs', 'number', '延迟显示回退内容的毫秒数，可减少快速加载图片时的闪动。'],
      ['SAvatarFallback.default', 'slot', '放置用户姓名首字、缩写或图标。'],
    ],
  },
  badge: {
    exportName: 'SBadge', label: '徽标',
    description: '用短标签标记记录的状态或类别，可通过变体区分草稿、已发布和失败。',
    api: [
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
      ['#content', 'slot', '设置正文。使用标题或页脚等快捷区域时，默认插槽也会作为正文。'],
    ],
  },
  carousel: {
    exportName: 'SCarousel', label: '轮播',
    description: '在同一区域浏览一组连续内容，可以拖动切换，也可以使用前后按钮或方向键。',
    api: [
      ['SCarousel.orientation', '"horizontal" | "vertical"', '默认为 horizontal。垂直模式使用上下方向键切换。'],
      ['SCarousel.opts', 'Embla 选项', '传入 loop、align 等轮播选项。'],
      ['SCarousel.@init-api', '(api: CarouselApi) => void', '挂载并初始化后获取 Embla 实例。'],
      ['SCarouselContent.default', 'slot', '每个独立页面使用一个 SCarouselItem。'],
    ],
    note: '前后按钮默认定位在内容区两侧，示例的外部宽度为两个按钮预留了空间。',
  },
  empty: {
    exportName: 'SEmpty', label: '空状态',
    description: '没有记录时，用图标和文字说明当前状态，并给用户一个可执行的操作。',
    api: [
      ['title / description', 'RenderContent', '提供空状态标题与说明，分别支持 #title 和 #description。'],
      ['#icon', 'slot', '放置提示图标，也可以直接传入 icon 属性。'],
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
    description: '用键帽样式展示快捷键，SKbdGroup 可以把一组连续按键放在一起。',
    api: [
      ['SKbd.default', 'slot', '单个按键的名称、符号或图标，渲染为原生 kbd。'],
      ['SKbdGroup.default', 'slot', '组合多个 SKbd 并设置键与键之间的间距。'],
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
    description: '按照发送方区分气泡的对齐方式和外观，连续气泡可放入一个 SBubbleGroup。',
    api: [
      ['SBubble.default / #reactions', 'slot', '直接写入气泡正文。用 reactions-side 和 reactions-align 调整回应区。'],
      ['SBubble.align', '"start" | "end"', '默认为 start。end 可以在纵向布局中将气泡靠末端排列。'],
      ['SBubble.variant', 'BubbleVariants["variant"]', '支持 default、secondary、muted、tinted、outline、ghost 和 destructive。'],
      ['SBubbleContent.as', 'PrimitiveProps["as"]', '默认使用 div。需要可点击气泡时可以改用 button。'],
      ['SBubbleReactions.side', '"top" | "bottom"', '将回应置于气泡上方或下方，默认 bottom。'],
    ],
  },
  'code-block': {
    exportName: 'SCodeBlock', label: '代码块',
    description: '并排展示文件名和复制按钮，支持行号、换行以及逐行渲染。',
    api: [
      ['SCodeBlock.#header / #title / #actions / #footer', 'slot', '可用 title 设置文件名，#actions 放复制按钮，#header 可自定义整个标题栏。'],
      ['SCodeBlockContent.lineNumbers', 'boolean', '默认为 false。开启后，纯文本插槽会自动按行拆分。'],
      ['SCodeBlockContent.startLine', 'number', '首行行号，默认为 1。'],
      ['SCodeBlockContent.wrap', 'boolean', '允许长行折行，默认为 false。'],
      ['SCodeBlockCopyButton.value', 'string', '必填。传入需要复制的原始代码。'],
    ],
  },
  marker: {
    exportName: 'SMarker', label: '内容标记',
    description: '为时间线或消息流插入日期、阶段或其他分组说明。',
    api: [
      ['SMarker.default / #icon', 'slot', '默认插槽显示分组说明，装饰图标放入 #icon。'],
      ['SMarker.variant', '"default" | "separator" | "border"', 'separator 在文字两侧添加分隔线，border 为整行添加下边框。'],
      ['SMarkerContent.default', 'slot', '显示分组的文字标签，可放置链接。'],
      ['SMarkerIcon.default', 'slot', '放置装饰图标，图标容器对辅助技术隐藏。'],
    ],
  },
  message: {
    exportName: 'SMessage', label: '消息',
    description: '把发件人、头像、内容和时间组成一条消息，正文中可嵌入气泡或附件。',
    api: [
      ['SMessage.#avatar / #header / #footer', 'slot', '分别放置头像、发送者信息与时间。默认插槽中的正文使用消息内容布局。'],
      ['SMessage.align', '"start" | "end"', '控制消息对齐，默认为 start。'],
      ['SMessageContent.default', 'slot', '纵向放置 SMessageHeader、正文和 SMessageFooter。'],
      ['SMessageAvatar.default', 'slot', '容纳头像内容，可以组合 SAvatar 和 SAvatarFallback。'],
    ],
  },
  'message-scroller': {
    exportName: 'SMessageScroller', label: '消息滚动区',
    description: '在限定高度内浏览连续消息。到达列表末尾时，可自动跟随新消息。',
    api: [
      ['SMessageScrollerProvider.autoScroll', 'boolean', '默认为 false。启用后，在列表末尾跟随新增内容。向上阅读时保留当前位置。'],
      ['SMessageScrollerProvider.defaultScrollPosition', '"start" | "end" | "last-anchor"', '选择首次滚动位置，默认 end。'],
      ['SMessageScrollerItem.messageId', 'string', '标识消息，供定位和可见性查询使用。'],
      ['SMessageScrollerButton.direction', '"start" | "end"', '决定跳到列表开头还是末尾，默认 end。'],
    ],
    note: '将视口、内容和跳转按钮放在同一个 SMessageScrollerProvider 内，并给外层滚动区域设置高度。',
  },
  questionnaire: {
    exportName: 'SQuestionnaire', label: '分步问卷',
    description: '用具名问题收集选择或文本回答，可逐步导航、标记必填项并提交表单。',
    api: [
      ['SQuestionnaire.items', 'readonly QuestionnaireItemDefinition[]', '按名称定义题目顺序，可为题目指定选项顺序。'],
      ['SQuestionnaire.v-model:item', 'string', '双向绑定当前题目的 name。'],
      ['SQuestionnaireItem.name', 'string', '必填。既是题目标识，也是表单提交中的字段名。'],
      ['SQuestionnaireItem.required', 'boolean', '启用后，当前题必须回答才能继续。'],
      ['SQuestionnaire.@submit', '(event: Event) => void', '验证通过后触发，用 FormData 从原生表单读取答案。'],
    ],
  },
  trace: {
    exportName: 'STrace', label: '执行记录',
    description: '显示任务步骤及其执行状态，可将详细输出放进折叠区域。',
    api: [
      ['STraceLine.#icon / #title / #description', 'slot', '按行定制图标、标题和附注，可用同名属性传文本或渲染函数。'],
      ['STraceLine.status', '"running" | "error" | "pending"', '为进行中、失败或等待中的步骤设置外观，普通完成行可省略。'],
      ['STraceCollapsible.v-model:open', 'boolean', '双向绑定详细记录的展开状态。'],
      ['STraceCollapsibleTrigger.default', 'slot', '通常承载 STraceLine，点击后切换同组的折叠内容。'],
      ['STraceDescription.default', 'slot', '显示耗时、结果数量等简短的步骤信息。'],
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
