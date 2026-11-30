import type { HTMLAttributes } from "vue"

export interface FieldControlAttributes {
  id: string
  "aria-describedby"?: string
  "aria-invalid"?: HTMLAttributes["aria-invalid"]
}
