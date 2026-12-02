import type { AcceptableValue, ListboxItemEmits, ListboxRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import type { DisplayAble } from "../../lib/display-able.js"
import type { RenderContent } from "../../lib/render-content.js"

export interface CommandOption {
  key?: PropertyKey
  value: AcceptableValue
  label: DisplayAble
  textValue?: string
  shortcut?: DisplayAble
  disabled?: boolean
  renderLabel?: RenderContent<{ option: CommandOption; label: DisplayAble }>
  onSelect?: (event: ListboxItemEmits["select"][0]) => void
}
export type CommandEntry = CommandOption | { key?: PropertyKey; label: DisplayAble; disabled?: boolean; separator?: boolean; options: readonly CommandOption[] }

export interface CommandProps extends ListboxRootProps {
  class?: HTMLAttributes["class"]
  search?: string
  defaultSearch?: string
  options?: readonly CommandEntry[]
  ariaLabel?: string
  autoFocus?: boolean
  placeholder?: string
  renderOption?: RenderContent<{ option: CommandOption }>
}
