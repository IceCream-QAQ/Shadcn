import type { Ref } from "vue"
import { createContext } from "reka-ui"

export interface CommandSearchInput {
  value: () => string | undefined
  initial?: string
  update: (value: string) => void
}

export { default as SCommand, default as Command } from "./Command.vue"
export { default as SCommandDialog, default as CommandDialog } from "./CommandDialog.vue"
export { default as SCommandGroup, default as CommandGroup } from "./CommandGroup.vue"
export { default as SCommandItem, default as CommandItem } from "./CommandItem.vue"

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
  disabled?: boolean
}>("CommandGroup")
export type { CommandOption, CommandEntry, CommandProps } from "./types.js"
