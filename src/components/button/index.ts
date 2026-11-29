import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as SButton, default as Button } from "./Button.vue"

export const buttonVariants = cva(
  "sv:inline-flex sv:items-center sv:justify-center sv:gap-2 sv:whitespace-nowrap sv:rounded-md sv:text-sm sv:font-medium sv:transition-all sv:disabled:pointer-events-none sv:disabled:opacity-50 sv:[&_svg]:pointer-events-none sv:[&_svg:not([class*='size-'])]:size-4 sv:shrink-0 sv:[&_svg]:shrink-0 sv:outline-none sv:focus-visible:border-ring sv:focus-visible:ring-ring/50 sv:focus-visible:ring-3 sv:aria-invalid:ring-destructive/20 sv:dark:aria-invalid:ring-destructive/40 sv:aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          "sv:bg-primary sv:text-primary-foreground sv:hover:bg-primary/90",
        destructive:
          "sv:bg-destructive sv:text-white sv:hover:bg-destructive/90 sv:focus-visible:ring-destructive/20 sv:dark:focus-visible:ring-destructive/40 sv:dark:bg-destructive/60",
        outline:
          "sv:border sv:bg-background sv:shadow-xs sv:hover:bg-accent sv:hover:text-accent-foreground sv:dark:bg-input/30 sv:dark:border-input sv:dark:hover:bg-input/50",
        secondary:
          "sv:bg-secondary sv:text-secondary-foreground sv:hover:bg-secondary/80",
        ghost:
          "sv:hover:bg-accent sv:hover:text-accent-foreground sv:dark:hover:bg-accent/50",
        link: "sv:text-primary sv:underline-offset-4 sv:hover:underline",
      },
      size: {
        "default": "sv:h-9 sv:px-4 sv:py-2 sv:has-[>svg]:px-3",
        "xs": "sv:h-6 sv:gap-1 sv:rounded-md sv:px-2 sv:text-xs sv:has-[>svg]:px-1.5 sv:[&_svg:not([class*='size-'])]:size-3",
        "sm": "sv:h-8 sv:rounded-md sv:gap-1.5 sv:px-3 sv:has-[>svg]:px-2.5",
        "lg": "sv:h-10 sv:rounded-md sv:px-6 sv:has-[>svg]:px-4",
        "icon": "sv:size-9",
        "icon-xs": "sv:size-6 sv:rounded-md sv:[&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "sv:size-8",
        "icon-lg": "sv:size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)
export type ButtonVariants = VariantProps<typeof buttonVariants>
