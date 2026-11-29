import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as SToggle, default as Toggle } from "./Toggle.vue"

export const toggleVariants = cva(
  "sv:inline-flex sv:items-center sv:justify-center sv:gap-2 sv:rounded-md sv:text-sm sv:font-medium sv:hover:bg-muted sv:hover:text-muted-foreground sv:disabled:pointer-events-none sv:disabled:opacity-50 sv:data-[state=on]:bg-accent sv:data-[state=on]:text-accent-foreground sv:[&_svg]:pointer-events-none sv:[&_svg:not([class*='size-'])]:size-4 sv:[&_svg]:shrink-0 sv:focus-visible:border-ring sv:focus-visible:ring-ring/50 sv:focus-visible:ring-3 sv:outline-none sv:transition-[color,box-shadow] sv:aria-invalid:ring-destructive/20 sv:dark:aria-invalid:ring-destructive/40 sv:aria-invalid:border-destructive sv:whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "sv:bg-transparent",
        outline:
          "sv:border sv:border-input sv:bg-transparent sv:shadow-xs sv:hover:bg-accent sv:hover:text-accent-foreground",
      },
      size: {
        default: "sv:h-9 sv:px-2 sv:min-w-9",
        sm: "sv:h-8 sv:px-1.5 sv:min-w-8",
        lg: "sv:h-10 sv:px-2.5 sv:min-w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

export type ToggleVariants = VariantProps<typeof toggleVariants>
