import { provide, shallowReactive } from "vue"
import { useControllableState } from "../../lib/controllable.js"
import { menuContext, type MenuContext, type MenuKey, type MenuOption } from "./types.js"

export interface MenuNavigationProps {
  modelValue?: MenuKey | null
  defaultValue?: MenuKey | null
  expandedKeys?: readonly MenuKey[]
  defaultExpandedKeys?: readonly MenuKey[]
}

export type MenuNavigationEmits = {
  "update:modelValue": [value: MenuKey]
  "update:expandedKeys": [keys: MenuKey[]]
  select: [option: MenuOption, event: Event]
}

export function provideMenuNavigation(props: MenuNavigationProps,
  emit: <E extends keyof MenuNavigationEmits>(event: E, ...args: MenuNavigationEmits[E]) => void,
  label: MenuContext["label"]) {
  const selected = useControllableState(() => props.modelValue, () => props.defaultValue ?? null, key => {
    if (key !== null) emit("update:modelValue", key)
  })
  const expanded = useControllableState<readonly MenuKey[]>(() => props.expandedKeys,
    () => props.defaultExpandedKeys ?? [], keys => emit("update:expandedKeys", [...keys]))
  const visited = shallowReactive(new Set<MenuKey>())
  provide(menuContext, {
    selected, expanded, label,
    isExpanded(option) {
      if (option.open !== undefined) return option.open
      return expanded.value.includes(option.key) || (props.expandedKeys === undefined && !visited.has(option.key) && !!option.defaultOpen)
    },
    toggleOption(option, next) {
      option.onUpdateOpen?.(next)
      if (option.open !== undefined) return
      visited.add(option.key)
      const keys = expanded.value.filter(key => key !== option.key)
      expanded.value = next ? [...keys, option.key] : keys
    },
    activate(option, event) {
      if (option.disabled) return
      option.onSelect?.(option, event)
      emit("select", option, event)
      if (!event.defaultPrevented) selected.value = option.key
    },
  })
}
