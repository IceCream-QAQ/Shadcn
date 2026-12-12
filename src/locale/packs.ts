import { defaultTranslations, type Translations } from "reka-ui"

const english: Partial<LocaleMessages> = {
  close: "Close", cancel: "Cancel", confirm: "Confirm", confirmAction: "Confirm this action?",
  dismiss: "Dismiss", dismissAlert: "Dismiss alert", loading: "Loading", menu: "Menu", more: "More",
  search: "Search", clearSearch: "Clear search", clearInput: "Clear input", clearSelection: "Clear selection",
  noResults: "No results.", commandPalette: "Command Palette", commandDescription: "Search for a command to run...",
  pickDate: "Pick a date", pickRange: "Pick a date range", clearRange: "Clear date range",
  lastWeek: "Last 7 days", lastMonth: "Last 30 days", lastQuarter: "Last 90 days",
  first: "First", previous: "Previous", next: "Next", last: "Last", morePages: "More pages",
  itemsPerPage: "Items per page", total: (count: string) => `${count} total`,
  chooseFiles: "Choose files", remove: "Remove", removeNamed: (name: string) => `Remove ${name}`,
  uploading: "Uploading", queued: "Queued", uploadFailed: "Upload failed", retry: "Retry", waitForUploads: "Wait for uploads to finish.",
  imageViewer: "Image viewer", image: (index: string) => `Image ${index}`, previousImage: "Previous image", nextImage: "Next image",
  zoomOut: "Zoom out", zoomIn: "Zoom in", rotateLeft: "Rotate left", rotateRight: "Rotate right", resetView: "Reset view", removeImage: "Remove image",
  back: "Back", nextStep: "Next", finish: "Finish", step: (index: string) => `Step ${index}`, previewAttachment: "Preview attachment",
  breadcrumb: "breadcrumb", copy: "Copy", copied: "Copied", scrollStart: "Scroll to start", scrollEnd: "Scroll to end", messages: "Messages",
  sidebar: "Sidebar", mobileSidebar: "Displays the mobile sidebar.", toggleSidebar: "Toggle Sidebar",
  previousQuestion: "Previous", nextQuestion: "Next", skip: "Skip", submit: "Submit", questionProgress: "Questionnaire progress", questionOf: (index: string, total: string) => `Question ${index} of ${total}`,
  answerOrSkip: "Choose an answer or skip this question.", answerRequired: "Choose an answer to continue.",
  notifications: "Notifications", closeNotification: "Close notification",
}

export type LocaleMessages = Readonly<typeof chinese>
export interface LocalePack {
  readonly name: string
  readonly messages: LocaleMessages
  readonly reka: Readonly<Translations>
}

type LocaleEntries<T> = { readonly [K in keyof T]?: T[K] | null | undefined }

/** Missing entries in either dictionary inherit the Simplified Chinese text. */
export interface LocalePackInput {
  readonly name: string
  readonly messages?: LocaleEntries<LocaleMessages>
  readonly reka?: LocaleEntries<Translations>
}
export type LocaleValue = string | LocalePackInput

export function mergeLocaleEntries<T extends object>(base: T, overrides?: LocaleEntries<T>): T {
  if (!overrides || overrides === base) return base
  const merged = { ...base }
  for (const key in base) merged[key] = overrides[key] ?? base[key]
  return merged
}

const chinese = {
  close: "关闭", cancel: "取消", confirm: "确认", confirmAction: "确认操作？",
  dismiss: "关闭", dismissAlert: "关闭提示", loading: "加载中", menu: "菜单", more: "更多",
  search: "搜索", clearSearch: "清除搜索", clearInput: "清除输入", clearSelection: "清除选择",
  noResults: "暂无结果", commandPalette: "命令面板", commandDescription: "搜索要运行的命令",
  pickDate: "选择日期", pickRange: "选择日期范围", clearRange: "清除日期范围",
  lastWeek: "最近一周", lastMonth: "最近一个月", lastQuarter: "最近三个月",
  first: "首页", previous: "上一页", next: "下一页", last: "末页", morePages: "更多页码",
  itemsPerPage: "每页条数", total: (count: string) => `共 ${count} 条`,
  chooseFiles: "选择文件", remove: "移除", removeNamed: (name: string) => `移除 ${name}`,
  uploading: "上传中", queued: "等待上传", uploadFailed: "上传失败", retry: "重试", waitForUploads: "请等待文件上传完成。",
  imageViewer: "图片查看器", image: (index: string) => `第 ${index} 张图片`, previousImage: "上一张图片", nextImage: "下一张图片",
  zoomOut: "缩小", zoomIn: "放大", rotateLeft: "向左旋转", rotateRight: "向右旋转", resetView: "复位", removeImage: "移除图片",
  back: "上一步", nextStep: "下一步", finish: "完成", step: (index: string) => `第 ${index} 步`, previewAttachment: "预览附件",
  breadcrumb: "面包屑导航", copy: "复制", copied: "已复制", scrollStart: "滚动到开头", scrollEnd: "滚动到末尾", messages: "消息",
  sidebar: "侧栏", mobileSidebar: "显示移动端侧栏。", toggleSidebar: "切换侧栏",
  previousQuestion: "上一题", nextQuestion: "下一题", skip: "跳过", submit: "提交", questionProgress: "问卷进度", questionOf: (index: string, total: string) => `第 ${index} 题，共 ${total} 题`,
  answerOrSkip: "请选择答案或跳过此题。", answerRequired: "请选择答案后继续。",
  notifications: "通知", closeNotification: "关闭通知",
}

const chinesePrimitives: Translations = {
  calendarLabel: "日期", calendarPrev: "上一页", calendarNext: "下一页",
  carouselRoleDescription: "轮播", carouselSlideRoleDescription: "幻灯片", carouselSlideLabel: "第 {index} 张，共 {total} 张",
  carouselPrev: "上一张", carouselNext: "下一张", carouselIndicatorGroup: "选择要显示的幻灯片",
  carouselIndicator: "转到第 {index} 张", carouselIndicatorTab: "第 {index} 张", carouselStopRotation: "暂停轮播", carouselStartRotation: "开始轮播",
  colorAreaRoleDescription: "颜色选择器", colorAreaThumbRoleDescription: "颜色控制点", colorChannelRed: "红色", colorChannelGreen: "绿色",
  colorChannelBlue: "蓝色", colorChannelHue: "色相", colorChannelSaturation: "饱和度", colorChannelLightness: "明度", colorChannelBrightness: "亮度",
  colorChannelAlpha: "透明度", colorSwatchRoleDescription: "色样", colorSwatchTransparent: "透明",
  comboboxTrigger: "显示选项", dateFieldDay: "日", dateFieldMonth: "月", dateFieldYear: "年", dateFieldHour: "时", dateFieldMinute: "分",
  dateFieldSecond: "秒", dateFieldDayPeriod: "上午或下午", dateFieldTimeZoneName: "时区", dateFieldEra: "纪元", dateFieldEmpty: "空",
  editableInput: "可编辑输入框", editableEdit: "编辑", editableSubmit: "提交", editableCancel: "取消",
  monthPickerLabel: "选择月份", monthPickerPrev: "上一年", monthPickerNext: "下一年",
  numberFieldRoleDescription: "数字输入框", numberFieldIncrement: "增加", numberFieldDecrement: "减少",
  paginationLabel: "分页导航", paginationFirst: "首页", paginationPrev: "上一页", paginationNext: "下一页", paginationLast: "末页", paginationPage: "第 {page} 页",
  pinInputLabel: "验证码输入框", pinInputLabelIndexed: "验证码第 {index} 位，共 {total} 位",
  sliderMinimum: "最小值", sliderMaximum: "最大值", sliderValue: "第 {index} 个值，共 {total} 个", sliderAreaRoleDescription: "二维滑块",
  stepperLabel: "步骤进度", stepperAnnouncement: "第 {step} 步，共 {total} 步", tagGroupRemove: "移除",
  toastLabel: "通知", toastViewportLabel: "通知（{hotkey}）", yearPickerLabel: "选择年份", yearPickerPrev: "上一页", yearPickerNext: "下一页",
}
export const zhCN: LocalePack = Object.freeze({ name: "zh-CN", messages: Object.freeze(chinese), reka: Object.freeze(chinesePrimitives) })
export const enUS: LocalePack = Object.freeze({
  name: "en-US",
  messages: Object.freeze(mergeLocaleEntries(zhCN.messages, english)),
  reka: defaultTranslations,
})
