import type { Ref } from "vue"
import { createContext } from "reka-ui"

export interface CommandSearchInput {
  value: () => string | undefined
  initial?: string
  update: (value: string) => void
}

export { default as SCommand, default as Command } from "./Command.vue"
export { default as SCommandDialog, default as CommandDialog } from "./CommandDialog.vue"
export { default as SCommandEmpty, default as CommandEmpty } from "./CommandEmpty.vue"
export { default as SCommandGroup, default as CommandGroup } from "./CommandGroup.vue"
export { default as SCommandInput, default as CommandInput } from "./CommandInput.vue"
export { default as SCommandItem, default as CommandItem } from "./CommandItem.vue"
export { default as SCommandList, default as CommandList } from "./CommandList.vue"
export { default as SCommandSeparator, default as CommandSeparator } from "./CommandSeparator.vue"
export { default as SCommandShortcut, default as CommandShortcut } from "./CommandShortcut.vue"

export const [useCommand, provideCommandContext] = createContext<{
  allItems: Ref<Map<string, string>>
  allGroups: Ref<Map<string, Set<string>>>
  registerSearchInput: (input: CommandSearchInput) => () => void
  filterState: {
    search: string
    filtered: { count: number, items: Map<string, number>, groups: Set<string> }
  }
}>("Command")

export const [useCommandGroup, provideCommandGroupContext] = createContext<{
  id?: string
}>("CommandGroup")
