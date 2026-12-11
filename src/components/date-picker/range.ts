import type { DateValue } from "@internationalized/date"
import type { DisplayAble } from "../../lib/display-able.js"

export interface DatePickerRange { start: DateValue; end: DateValue }
export interface DateRangeShortcut {
  label: DisplayAble
  value: DatePickerRange | (() => DatePickerRange)
}
