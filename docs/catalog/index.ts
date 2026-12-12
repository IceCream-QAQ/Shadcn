import type { ComponentDoc } from "./types"
import forms from "./forms"
import interactions from "./interactions"
import content from "./content"

export function componentTitle(exportName: string) {
  return exportName.replace(/^S(?=[A-Z])/, "")
}

export function componentLabel(doc: ComponentDoc) {
  return doc.deprecated ? `${doc.label}（已弃用）` : doc.label
}

export const catalog: Record<string, ComponentDoc & { title: string }> = Object.fromEntries(
  Object.entries({ ...forms, ...interactions, ...content }).map(([slug, doc]) => [
    slug, { ...doc, title: componentTitle(doc.exportName) },
  ]),
)

export const sections = [
  { id: "forms", title: "输入与表单", slugs: ["button", "input", "select", "switch", "checkbox", "checkbox-group", "radio-group", "slider", "textarea", "button-group", "combobox", "field", "form", "input-otp", "label", "native-select", "number-field", "pin-input", "tags-input", "toggle", "toggle-group", "upload"] },
  { id: "data", title: "日期与数据", slugs: ["calendar", "range-calendar", "date-picker", "chart", "data-table", "progress", "table"] },
  { id: "navigation", title: "导航与菜单", slugs: ["breadcrumb", "command", "context-menu", "dropdown-menu", "menu", "menubar", "navigation-menu", "pagination", "sidebar", "stepper", "tabs"] },
  { id: "feedback", title: "弹层与反馈", slugs: ["alert", "alert-dialog", "dialog", "drawer", "hover-card", "image-viewer", "popover", "sheet", "sonner", "toast", "tooltip", "tour"] },
  { id: "layout", title: "内容与布局", slugs: ["config-provider", "accordion", "aspect-ratio", "avatar", "badge", "card", "carousel", "collapsible", "empty", "item", "kbd", "resizable", "scroll-area", "separator", "skeleton", "spinner", "typography", "watermark"] },
  { id: "messages", title: "消息与交互", slugs: ["attachment", "bubble", "code-block", "marker", "message", "message-scroller", "questionnaire", "trace"] },
]
