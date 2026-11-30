import type { RenderContent } from "./render-content.js"

import type { DisplayAble } from "./display-able.js"

export interface CollectionItem<Value extends string | number = string | number, Label = string> {
  value: Value
  label: Label
  disabled?: boolean
  href?: string
  content?: RenderContent<{ item: CollectionItem<Value, Label> }>
}

export type PanelItem<Value extends string | number = string | number> = CollectionItem<Value, DisplayAble> & { forceMount?: boolean }
