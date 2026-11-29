import { h, type Component, type VNodeChild } from "vue"
import type { MenuOption } from "../components/menu/types.js"

interface MenuParts { item: Component; sub: Component; subTrigger: Component; subContent: Component }

/** Keep each menu family's keyboard, focus, disabled and sub-menu behaviour in its Reka primitives. */
export function menuEntries(options: readonly MenuOption[], parts: MenuParts, label: (option: MenuOption) => VNodeChild, select: (option: MenuOption, event: Event) => void): VNodeChild {
  return options.map(option => {
    if (option.children?.length) return h(parts.sub, { key: option.key }, () => [
      h(parts.subTrigger, { disabled: option.disabled, textValue: option.label }, () => label(option)),
      h(parts.subContent, null, () => menuEntries(option.children!, parts, label, select)),
    ])
    return h(parts.item, {
      key: option.key, disabled: option.disabled, textValue: option.label, asChild: !!option.href,
      onSelect: (event: Event) => {
        option.onSelect?.(option, event)
        select(option, event)
      },
    }, () => option.href ? h("a", { href: option.disabled ? undefined : option.href }, [label(option)]) : label(option))
  })
}
