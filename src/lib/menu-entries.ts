import { h, shallowReactive, type Component, type VNodeChild } from "vue"
import type { MenuChecked, MenuKey, MenuOption } from "../components/menu/types.js"
import { renderContent, type RenderContent } from "./render-content.js"

interface MenuParts {
  item: Component; sub: Component; subTrigger: Component; subContent: Component
  group: Component; label: Component; separator: Component; shortcut: Component
  checkbox: Component; radioGroup: Component; radio: Component
}

export function menuLabel(option: MenuOption, slot?: (scope: { option: MenuOption }) => VNodeChild, renderer?: RenderContent<{ option: MenuOption }>) {
  const scope = { option }
  return slot?.(scope) ?? renderContent(option.renderLabel ?? renderer ?? option.label ?? String(option.key), scope)
}

// The owner survives the popup portal being unmounted between openings.
export function createMenuEntries(parts: MenuParts, label: (option: MenuOption) => VNodeChild, select: (option: MenuOption, event: Event) => void) {
  const checks = shallowReactive(new Map<string, MenuChecked>())
  const choices = shallowReactive(new Map<string, MenuKey>())
  function current<T>(saved: Map<string, T>, id: string, supplied: T | undefined, initial: T): T {
    if (supplied !== undefined || !saved.has(id)) saved.set(id, supplied ?? initial)
    return saved.get(id)!
  }
  function entries(options: readonly MenuOption[], parent: readonly MenuKey[] = [], radio = false, disabled = false): VNodeChild[] {
    return options.map(option => {
      const path = [...parent, option.key]
      const id = JSON.stringify(path)
      const base = { key: option.key, disabled: disabled || option.disabled, textValue: option.textValue ?? (typeof option.label === "string" ? option.label : undefined) }
      const onSelect = (event: Event) => { option.onSelect?.(option, event); select(option, event) }
      const body = () => [label(option), option.shortcut != null || option.renderShortcut
        ? h(parts.shortcut, null, () => renderContent(option.renderShortcut ?? option.shortcut, { option })) : null]

      if (option.type === "separator") return h(parts.separator, { key: option.key })
      if (option.type === "group" || option.type === "radio-group") {
        const isRadio = option.type === "radio-group"
        const groupProps = isRadio ? {
          modelValue: current(choices, id, option.modelValue, option.defaultValue ?? ""),
          "onUpdate:modelValue": (value: MenuKey) => {
            if (option.modelValue === undefined) choices.set(id, value)
            option.onUpdateValue?.(value)
          },
        } : {}
        return h(isRadio ? parts.radioGroup : parts.group, { key: option.key, ...groupProps }, () => [
          option.label || option.renderLabel ? h(parts.label, null, () => label(option)) : null,
          ...entries(option.children ?? [], path, isRadio, !!base.disabled),
        ])
      }
      if (option.children) return h(parts.sub, { key: option.key, open: option.open, defaultOpen: option.defaultOpen,
        "onUpdate:open": option.onUpdateOpen }, () => [
        h(parts.subTrigger, base, () => label(option)),
        h(parts.subContent, null, () => entries(option.children!, path)),
      ])
      if (radio) return h(parts.radio, { ...base, value: option.key, onSelect }, body)
      if (option.type === "checkbox") return h(parts.checkbox, {
        ...base, onSelect, modelValue: current(checks, id, option.checked, option.defaultChecked ?? false),
        "onUpdate:modelValue": (value: boolean) => {
          if (option.checked === undefined) checks.set(id, value)
          option.onUpdateChecked?.(value)
        },
      }, body)
      return h(parts.item, { ...base, variant: option.variant, onSelect, asChild: !!option.href }, () =>
        option.href ? h("a", { href: base.disabled ? undefined : option.href }, body()) : body())
    })
  }
  return entries
}
