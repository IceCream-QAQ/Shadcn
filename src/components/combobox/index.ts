import Combobox from "./Combobox.vue"
import type { WithChoiceInstance } from "../select/selection.js"

export const SCombobox = Combobox as WithChoiceInstance<typeof Combobox>
export { SCombobox as Combobox }
export { SOption, Option, SOptionGroup, OptionGroup } from "../select/index.js"
export type { SelectEntry, SelectOption, SelectOptionGroup } from "../select/options.js"
