import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as SButtonGroup, default as ButtonGroup } from "./ButtonGroup.vue"
export { default as SButtonGroupSeparator, default as ButtonGroupSeparator } from "./ButtonGroupSeparator.vue"
export { default as SButtonGroupText, default as ButtonGroupText } from "./ButtonGroupText.vue"

export const buttonGroupVariants = cva(
  "sv:flex sv:w-fit sv:items-stretch sv:[&>*]:focus-visible:z-10 sv:[&>*]:focus-visible:relative sv:[&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit sv:[&>input]:flex-1 sv:has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-md sv:has-[>[data-slot=button-group]]:gap-2",
  {
    variants: {
      orientation: {
        horizontal:
          "sv:[&>*:not(:first-child)]:rounded-l-none sv:[&>*:not(:first-child)]:border-l-0 sv:[&>*:not(:last-child)]:rounded-r-none",
        vertical:
          "sv:flex-col sv:[&>*:not(:first-child)]:rounded-t-none sv:[&>*:not(:first-child)]:border-t-0 sv:[&>*:not(:last-child)]:rounded-b-none",
      },
    },
    defaultVariants: {
      orientation: "horizontal",
    },
  },
)

export type ButtonGroupVariants = VariantProps<typeof buttonGroupVariants>
