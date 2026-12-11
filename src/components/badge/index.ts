import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as SBadge, default as Badge } from "./Badge.vue"

export const badgeVariants = cva(
  "sv:inline-flex sv:items-center sv:justify-center sv:rounded-full sv:border sv:px-2 sv:py-0.5 sv:text-xs sv:font-medium sv:w-fit sv:whitespace-nowrap sv:shrink-0 sv:[&>svg]:size-3 sv:gap-1 sv:[&>svg]:pointer-events-none sv:focus-visible:border-ring sv:focus-visible:ring-ring/50 sv:focus-visible:ring-3 sv:aria-invalid:ring-destructive/20 sv:dark:aria-invalid:ring-destructive/40 sv:aria-invalid:border-destructive sv:transition-[color,box-shadow] sv:overflow-hidden",
  {
    variants: {
      variant: {
        success: "sv:border-transparent sv:bg-success sv:text-success-foreground",
        warning: "sv:border-transparent sv:bg-warning sv:text-warning-foreground",
        info: "sv:border-transparent sv:bg-info sv:text-info-foreground",
        default:
          "sv:border-transparent sv:bg-primary sv:text-primary-foreground sv:[a&]:hover:bg-primary/90",
        secondary:
          "sv:border-transparent sv:bg-secondary sv:text-secondary-foreground sv:[a&]:hover:bg-secondary/90",
        destructive:
         "sv:border-transparent sv:bg-destructive sv:text-white sv:[a&]:hover:bg-destructive/90 sv:focus-visible:ring-destructive/20 sv:dark:focus-visible:ring-destructive/40 sv:dark:bg-destructive/60",
        outline:
          "sv:text-foreground sv:[a&]:hover:bg-accent sv:[a&]:hover:text-accent-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)
export type BadgeVariants = VariantProps<typeof badgeVariants>
