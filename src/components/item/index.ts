import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as SItem, default as Item } from "./Item.vue"
export { default as SItemActions, default as ItemActions } from "./ItemActions.vue"
export { default as SItemContent, default as ItemContent } from "./ItemContent.vue"
export { default as SItemDescription, default as ItemDescription } from "./ItemDescription.vue"
export { default as SItemFooter, default as ItemFooter } from "./ItemFooter.vue"
export { default as SItemGroup, default as ItemGroup } from "./ItemGroup.vue"
export { default as SItemHeader, default as ItemHeader } from "./ItemHeader.vue"
export { default as SItemMedia, default as ItemMedia } from "./ItemMedia.vue"
export { default as SItemSeparator, default as ItemSeparator } from "./ItemSeparator.vue"
export { default as SItemTitle, default as ItemTitle } from "./ItemTitle.vue"

export const itemVariants = cva(
  "sv:group/item sv:flex sv:items-center sv:border sv:border-transparent sv:text-sm sv:rounded-md sv:transition-colors sv:[a]:hover:bg-accent/50 sv:[a]:transition-colors sv:duration-100 sv:flex-wrap sv:outline-none sv:focus-visible:border-ring sv:focus-visible:ring-ring/50 sv:focus-visible:ring-3",
  {
    variants: {
      variant: {
        default: "sv:bg-transparent",
        outline: "sv:border-border",
        muted: "sv:bg-muted/50",
      },
      size: {
        default: "sv:p-4 sv:gap-4 ",
        sm: "sv:py-3 sv:px-4 sv:gap-2.5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

export const itemMediaVariants = cva(
  "sv:flex sv:shrink-0 sv:items-center sv:justify-center sv:gap-2 sv:group-has-[[data-slot=item-description]]/item:self-start sv:[&_svg]:pointer-events-none sv:group-has-[[data-slot=item-description]]/item:translate-y-0.5",
  {
    variants: {
      variant: {
        default: "sv:bg-transparent",
        icon: "sv:size-8 sv:border sv:rounded-sm sv:bg-muted sv:[&_svg:not([class*='size-'])]:size-4",
        image:
          "sv:size-10 sv:rounded-sm sv:overflow-hidden sv:[&_img]:size-full sv:[&_img]:object-cover",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

export type ItemVariants = VariantProps<typeof itemVariants>
export type ItemMediaVariants = VariantProps<typeof itemMediaVariants>
