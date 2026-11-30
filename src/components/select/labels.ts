import { type VNodeChild } from "vue"
import { createDisplayRenderer, displayNode, displayText } from "../../lib/display.js"
import { labelSlotKey, type Entry, type OptionEntry } from "./declarations.js"
import type { ResolvedOptionLabel } from "./options.js"

export { displayNode as labelNode }

export function createLabelRenderer() {
  const display = createDisplayRenderer()
  const source = (entry: Entry) => entry[labelSlotKey]?.() ?? entry.label
  return {
    render: (entry: Entry, outlet: (label: ResolvedOptionLabel) => VNodeChild = displayNode, pending?: () => VNodeChild) =>
      display.render(source(entry), outlet, pending),
    searchText(option: OptionEntry): string {
      return option.textValue ?? (displayText(display.resolved(source(option))) || (typeof option.value === "string" ? option.value : ""))
    },
  }
}
