import type { DisplayAble } from "../../lib/display-able.js"

export type StepperEntry = ({ step: number; value?: never } | { value: number; step?: never }) & {
  title?: DisplayAble
  label?: DisplayAble
  description?: DisplayAble
  icon?: DisplayAble
  disabled?: boolean
  completed?: boolean
}

export interface StepScope { step: number; state: "active" | "inactive" | "completed" }
