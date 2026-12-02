// Expressions are authored alongside the examples and compiled at build time.
// Nothing entered by a reader is compiled or evaluated.
export type Bindings = Record<string, string | null>
export interface Scene {
  /** The target component has a single ATTRS marker. Other components provide its real context. */
  template: string
  attrs?: Bindings
  locals?: Record<string, string>
  state?: Record<string, string>
  imports?: string[]
  hint?: string
}
export interface Observation { selector?: string; attribute?: string; property?: string; tag?: boolean }
export interface Changes extends Partial<Scene> {
  observe?: Observation
  form?: boolean
  model?: boolean
  /** For values obtained from a mounted component (for example a chart instance). */
  binding?: string
}
export interface Expression { label: string; code: string }
export interface PropertyDemo extends Changes {
  title: string
  description: string
  choices: Expression[]
}
export type Recipes = Record<string, PropertyDemo>
export const expr = (label: string, code: string): Expression => ({ label, code })
function literal(value: unknown): Expression {
  if (value && typeof value === "object" && "code" in value && "label" in value) return { ...(value as Expression) }
  const code = JSON.stringify(value) ?? "undefined"
  let label = typeof value === "string" ? value || "空字符串" : value === undefined ? "不设置" : code
  if (Array.isArray(value)) {
    label = value.length ? value.map(item => typeof item === "object" && item ? item.label ?? item.title ?? item.name ?? item.text ?? JSON.stringify(item) : item).join("、") : "空列表"
  }
  if (label.startsWith("data:image/")) label = "内嵌图片"
  if (label.length > 34) label = label.slice(0,33) + "…"
  return expr(label, code)
}
export function choose(title: string, description: string, values: readonly unknown[], changes: Changes = {}): PropertyDemo {
  const choices = values.map(literal)
  return { title, description, choices, ...changes }
}
export function compare(title: string, description: string, first: unknown, second: unknown, changes: Changes = {}): PropertyDemo {
  return choose(title, description, [first, second], changes)
}
export function flag(title: string, description: string, changes?: Changes) {
  return compare(title, description, expr("关闭", "false"), expr("开启", "true"), changes)
}
export function scene(template: string, attrs: Bindings = {}, locals: Record<string, string> = {}, hint?: string): Scene {
  return { template, attrs, locals, hint }
}
export const options = [{ value: "draft", label: "草稿" }, { value: "review", label: "审核中" }, { value: "done", label: "已完成" }]
export const records = [{ id: 1, name: "林舟", count: 8 }, { id: 2, name: "陈夏", count: 3 }]
