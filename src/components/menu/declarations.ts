import type { VNodeChild } from "vue"
import { declarationNodes, declarationSlot } from "../../lib/declaration-nodes.js"
import MenuItem from "./MenuItem.vue"
import MenuGroup from "./MenuGroup.vue"
import SubMenu from "./SubMenu.vue"
import type { MenuOption } from "./types.js"

export function menuDeclarations(children: VNodeChild): MenuOption[] {
  return declarationNodes(children, [MenuItem, MenuGroup, SubMenu]).map((node, index) => {
    const p = node.props ?? {}
    const key = p.value ?? node.key ?? index
    const branch = node.type !== MenuItem
    const label = declarationSlot(node, "label") ?? (!branch ? declarationSlot(node, "default") : undefined)
    const nested = declarationSlot(node, branch ? "default" : "children")
    const shortcut = declarationSlot(node, "shortcut")
    const content = declarationSlot(node, "content")
    return {
      key, label: p.label ?? (node.type === MenuGroup ? "" : String(key)), href: p.href,
      textValue: p.textValue ?? p["text-value"], disabled: p.disabled === "" || !!p.disabled,
      type: p.type ?? (node.type === MenuGroup ? "group" : undefined), shortcut: p.shortcut,
      ...(label && { renderLabel: label }), ...(shortcut && { renderShortcut: shortcut }),
      content: content ?? p.content, ...(nested && { children: menuDeclarations(nested()) }),
      variant: p.variant, active: boolProp(p.active),
      checked: checkedProp(p.checked), defaultChecked: checkedProp(p.defaultChecked ?? p["default-checked"]),
      modelValue: p.modelValue ?? p["model-value"], defaultValue: p.defaultValue ?? p["default-value"],
      open: boolProp(p.open), defaultOpen: boolProp(p.defaultOpen ?? p["default-open"]),
      onUpdateChecked: p["onUpdate:checked"], onUpdateValue: p["onUpdate:modelValue"], onUpdateOpen: p["onUpdate:open"],
      onSelect: p.onSelect && ((_option, event) => p.onSelect(event)),
    }
  })
}

function boolProp(value: unknown) {
  return value === undefined ? undefined : value === "" || !!value
}

function checkedProp(value: unknown) {
  return value === "indeterminate" ? value : boolProp(value)
}
