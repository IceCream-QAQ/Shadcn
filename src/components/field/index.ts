import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export const fieldVariants = cva(
  "sv:group/field sv:flex sv:w-full sv:gap-3 sv:data-[invalid=true]:text-destructive",
  {
    variants: {
      orientation: {
        vertical: ["sv:flex-col sv:[&>*]:w-full sv:sr-only-child:w-auto"],
        horizontal: [
          "sv:flex-row sv:items-center",
          "sv:[&>[data-slot=field-label]]:flex-auto",
          "sv:has-[>[data-slot=field-content]]:items-start sv:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
        ],
        responsive: [
          "sv:flex-col sv:[&>*]:w-full sv:sr-only-child:w-auto sv:@md/sv-field-group:flex-row sv:@md/sv-field-group:items-center sv:@md/sv-field-group:[&>*]:w-auto",
          "sv:@md/sv-field-group:[&>[data-slot=field-label]]:flex-auto",
          "sv:@md/sv-field-group:has-[>[data-slot=field-content]]:items-start sv:@md/sv-field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
        ],
      },
    },
    defaultVariants: {
      orientation: "vertical",
    },
  },
)

export type FieldVariants = VariantProps<typeof fieldVariants>

export { default as SField, default as Field } from "./Field.vue"
export { default as SFieldSet, default as FieldSet } from "./FieldSet.vue"
export type { FieldControlAttributes } from "./types.js"
