import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as SInputGroup, default as InputGroup } from "./InputGroup.vue"
export { default as SInputGroupAddon, default as InputGroupAddon } from "./InputGroupAddon.vue"
export { default as SInputGroupButton, default as InputGroupButton } from "./InputGroupButton.vue"
export { default as SInputGroupInput, default as InputGroupInput } from "./InputGroupInput.vue"
export { default as SInputGroupText, default as InputGroupText } from "./InputGroupText.vue"
export { default as SInputGroupTextarea, default as InputGroupTextarea } from "./InputGroupTextarea.vue"

export const inputGroupAddonVariants = cva(
  "sv:text-muted-foreground sv:flex sv:h-auto sv:cursor-text sv:items-center sv:justify-center sv:gap-2 sv:py-1.5 sv:text-sm sv:font-medium sv:select-none sv:[&>svg:not([class*='size-'])]:size-4 sv:[&>kbd]:rounded-[calc(var(--sv-radius)-5px)] sv:group-data-[disabled=true]/input-group:opacity-50",
  {
    variants: {
      align: {
        "inline-start":
          "sv:order-first sv:pl-3 sv:has-[>button]:ml-[-0.45rem] sv:has-[>kbd]:ml-[-0.35rem]",
        "inline-end":
          "sv:order-last sv:pr-3 sv:has-[>button]:mr-[-0.45rem] sv:has-[>kbd]:mr-[-0.35rem]",
        "block-start":
          "sv:order-first sv:w-full sv:justify-start sv:px-3 sv:pt-3 sv:with-border-b:pb-3 sv:group-has-[>input]/input-group:pt-2.5",
        "block-end":
          "sv:order-last sv:w-full sv:justify-start sv:px-3 sv:pb-3 sv:with-border-t:pt-3 sv:group-has-[>input]/input-group:pb-2.5",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  },
)

export type InputGroupVariants = VariantProps<typeof inputGroupAddonVariants>

export const inputGroupButtonVariants = cva(
  "sv:text-sm sv:shadow-none sv:flex sv:gap-2 sv:items-center",
  {
    variants: {
      size: {
        "xs": "sv:h-6 sv:gap-1 sv:px-2 sv:rounded-[calc(var(--sv-radius)-5px)] sv:[&>svg:not([class*='size-'])]:size-3.5 sv:has-[>svg]:px-2",
        "sm": "sv:h-8 sv:px-2.5 sv:gap-1.5 sv:rounded-md sv:has-[>svg]:px-2.5",
        "icon-xs": "sv:size-6 sv:rounded-[calc(var(--sv-radius)-5px)] sv:p-0 sv:has-[>svg]:p-0",
        "icon-sm": "sv:size-8 sv:p-0 sv:has-[>svg]:p-0",
      },
    },
    defaultVariants: {
      size: "xs",
    },
  },
)

export type InputGroupButtonVariants = VariantProps<typeof inputGroupButtonVariants>
