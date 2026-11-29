import { inject, type ComputedRef, type InjectionKey, type VNodeChild } from "vue"
import type { RenderContent } from "../../lib/render-content.js"

export type MenuKey = string | number
export interface MenuOption {
  key: MenuKey
  label: string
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
  toggle: (key: MenuKey) => void
  label: (option: MenuOption) => VNodeChild
}
export const menuContext: InjectionKey<MenuContext> = Symbol("SMenu")
export function useMenu() {
  const context = inject(menuContext)
  if (!context) throw new Error("SMenuItem requires an SMenu ancestor")
  return context
}
