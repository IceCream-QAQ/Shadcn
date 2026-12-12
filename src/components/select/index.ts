import Select from "./Select.vue"
import Option from "./Option.vue"
import type { WithChoiceInstance } from "./selection.js"

export const SSelect = Select as WithChoiceInstance<typeof Select>
export const SOption = Option as WithChoiceInstance<typeof Option>
export { SSelect as Select, SOption as Option }
export { default as SOptionGroup, default as OptionGroup } from "./OptionGroup.vue"
export type { DisplayAble, DisplayAble as OptionLabel } from "../../lib/display-able.js"
export type { ResolvedOptionLabel, SelectOption, SelectOptionGroup, SelectEntry } from "./options.js"
