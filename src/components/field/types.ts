import type { HTMLAttributes } from "vue"

export interface FieldControlAttributes {
  id: string
  required?: boolean
  "aria-describedby"?: string
  "aria-invalid"?: HTMLAttributes["aria-invalid"]
}
