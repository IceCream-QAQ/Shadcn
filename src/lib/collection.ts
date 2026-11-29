import type { RenderContent } from "./render-content.js"

export interface CollectionItem<Value extends string | number = string | number> {
  value: Value
  label: string
  disabled?: boolean
  href?: string
  content?: RenderContent<{ item: CollectionItem<Value> }>
}
