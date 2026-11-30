import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as SEmpty, default as Empty } from "./Empty.vue"

export const emptyMediaVariants = cva(
  "sv:mb-2 sv:flex sv:shrink-0 sv:items-center sv:justify-center sv:[&_svg]:pointer-events-none sv:[&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "sv:bg-transparent",
        icon: "sv:bg-muted sv:text-foreground sv:flex sv:size-10 sv:shrink-0 sv:items-center sv:justify-center sv:rounded-lg sv:[&_svg:not([class*='size-'])]:size-6",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

export type EmptyMediaVariants = VariantProps<typeof emptyMediaVariants>
