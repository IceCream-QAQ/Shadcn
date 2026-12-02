import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as SButtonGroup, default as ButtonGroup } from "./ButtonGroup.vue"

export const buttonGroupVariants = cva(
  "sv:flex sv:w-fit sv:items-stretch sv:[&>*]:focus-visible:z-10 sv:[&>*]:focus-visible:relative sv:[&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit sv:[&>input]:flex-1 sv:has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-md sv:has-[>[data-slot=button-group]]:gap-2",
  {
    variants: {
      orientation: {
        horizontal: [
          "sv:button-group-after-first:rounded-l-none! sv:button-group-after-first:border-l-0!",
          "sv:button-group-before-last:rounded-r-none!",
          "sv:[&>*:has(+[data-slot=button-group-separator])]:border-r-0!",
        ],
        vertical: [
          "sv:flex-col sv:button-group-after-first:rounded-t-none! sv:button-group-after-first:border-t-0!",
          "sv:button-group-before-last:rounded-b-none!",
          "sv:[&>*:has(+[data-slot=button-group-separator])]:border-b-0!",
        ],
      },
    },
    defaultVariants: {
      orientation: "horizontal",
    },
  },
)

export type ButtonGroupVariants = VariantProps<typeof buttonGroupVariants>
