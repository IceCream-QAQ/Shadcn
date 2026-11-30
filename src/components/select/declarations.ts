import { Comment, Fragment, Text, h, isVNode, type VNode, type VNodeChild } from "vue"
import { declarationSlot as slotOf } from "../../lib/declaration-nodes.js"
import Option from "./Option.vue"
import OptionGroup from "./OptionGroup.vue"
import type { SelectOption, SelectOptionGroup } from "./options.js"

export const labelSlotKey = Symbol("Select declaration label slot")
type LabelSlot = () => VNode | VNode[] | undefined
type Declaration = { attrs?: Record<string, unknown>; [labelSlotKey]?: LabelSlot }
export type OptionEntry = SelectOption & Declaration
type GroupEntry = Omit<SelectOptionGroup, "options"> & Declaration & { options: readonly OptionEntry[] }
export type Entry = OptionEntry | GroupEntry

function hasSlotContent(content: VNodeChild): boolean {
  if (Array.isArray(content)) return content.some(hasSlotContent)
  if (isVNode(content)) {
    if (content.type === Fragment) return hasSlotContent(content.children as VNodeChild)
    if (content.type === Text) return hasSlotContent(content.children as VNodeChild)
    return content.type !== Comment
  }
  if (typeof content === "string") return content.trim().length > 0
  return content != null && typeof content !== "boolean"
}

function labelSlotOf(node: VNode): LabelSlot | undefined {
  const named = slotOf(node, "label")
  const shorthand = node.type === Option ? slotOf(node, "default") : undefined
  if (!named && !shorthand) return
  const scope = node.type === Option ? { value: node.props?.value } : {}
  return () => {
    for (const slot of [named, shorthand]) {
      const content = slot?.(scope)
      if (!hasSlotContent(content)) continue
      if (isVNode(content) || (Array.isArray(content) && content.every(isVNode))) return content
      return h(Fragment, null, Array.isArray(content) ? content : [content])
    }
  }
}

// Fragments from v-for and template are transparent. Do not visit the descendants of rejected nodes.
export function declaredEntries(nodes: VNodeChild, invalid: (inGroup: boolean) => void): Entry[] {
  function visit(child: VNodeChild, inGroup: boolean, output: Entry[]) {
    if (Array.isArray(child)) {
      for (const node of child) visit(node, inGroup, output)
      return
    }
    if (child == null || typeof child === "boolean") return
    if (!isVNode(child)) {
      if (String(child).trim()) invalid(inGroup)
      return
    }
    if (child.type === Fragment) return visit(child.children as VNodeChild, inGroup, output)
    if (child.type === Comment || (child.type === Text && !String(child.children).trim())) return

    const { key, label, value, disabled, textValue, "text-value": kebabText, ...attrs } = child.props ?? {}
    const common = { key, label: label ?? "", disabled: disabled === "" || Boolean(disabled), attrs }
    if (child.type === Option) {
      output.push({ ...common, [labelSlotKey]: labelSlotOf(child), value, textValue: textValue ?? kebabText })
    } else if (!inGroup && child.type === OptionGroup) {
      const options: OptionEntry[] = []
      visit(slotOf(child, "default")?.(), true, options)
      output.push({ ...common, [labelSlotKey]: labelSlotOf(child), options })
    } else {
      invalid(inGroup)
    }
  }

  const entries: Entry[] = []
  visit(nodes, false, entries)
  return entries
}
