import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as SAlert, default as Alert } from "./Alert.vue"
export { default as SAlertDescription, default as AlertDescription } from "./AlertDescription.vue"
export { default as SAlertTitle, default as AlertTitle } from "./AlertTitle.vue"

export const alertVariants = cva(
  "sv:relative sv:w-full sv:rounded-lg sv:border sv:px-4 sv:py-3 sv:text-sm sv:grid sv:has-[>svg]:grid-cols-[calc(var(--sv-spacing)*4)_1fr] sv:grid-cols-[0_1fr] sv:has-[>svg]:gap-x-3 sv:gap-y-0.5 sv:items-start sv:[&>svg]:size-4 sv:[&>svg]:translate-y-0.5 sv:[&>svg]:text-current",
  {
    variants: {
      variant: {
        default: "sv:bg-card sv:text-card-foreground",
        destructive:
          "sv:text-destructive sv:bg-card sv:[&>svg]:text-current sv:*:data-[slot=alert-description]:text-destructive/90",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

export type AlertVariants = VariantProps<typeof alertVariants>
