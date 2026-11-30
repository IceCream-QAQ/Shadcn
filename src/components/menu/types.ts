import { inject, type ComputedRef, type InjectionKey, type VNodeChild } from "vue"
import type { RenderContent } from "../../lib/render-content.js"

import type { DisplayAble } from "../../lib/display-able.js"

export type MenuKey = string | number
export type MenuChecked = boolean | "indeterminate"
export interface MenuOption {
  key: MenuKey
  label?: DisplayAble
  type?: "item" | "checkbox" | "separator" | "group" | "radio-group"
  variant?: "default" | "destructive"
  active?: boolean
  textValue?: string
  shortcut?: DisplayAble
  checked?: MenuChecked
  defaultChecked?: MenuChecked
  modelValue?: MenuKey
  defaultValue?: MenuKey
  open?: boolean
  defaultOpen?: boolean
  onUpdateChecked?: (checked: boolean) => void
  onUpdateValue?: (value: MenuKey) => void
  onUpdateOpen?: (open: boolean) => void
  renderShortcut?: RenderContent<{ option: MenuOption }>
  content?: RenderContent<{ option: MenuOption }>
  href?: string
  disabled?: boolean
  children?: readonly MenuOption[]
  renderLabel?: RenderContent<{ option: MenuOption }>
  onSelect?: (option: MenuOption, event: Event) => void
}

export interface MenuContext {
  selected: ComputedRef<MenuKey | null>
  expanded: ComputedRef<readonly MenuKey[]>
  activate: (option: MenuOption, event: Event) => void
  isExpanded: (option: MenuOption) => boolean
  toggleOption: (option: MenuOption, next: boolean) => void
  label: (option: MenuOption) => VNodeChild
}
export const menuContext: InjectionKey<MenuContext> = Symbol("SMenu")
export function useMenu() {
  const context = inject(menuContext)
  if (!context) throw new Error("SMenuItem requires an SMenu ancestor")
  return context
}
