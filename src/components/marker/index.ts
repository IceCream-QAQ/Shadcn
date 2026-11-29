import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as SMarker, default as Marker } from "./Marker.vue"
export { default as SMarkerContent, default as MarkerContent } from "./MarkerContent.vue"
export { default as SMarkerIcon, default as MarkerIcon } from "./MarkerIcon.vue"

export const markerVariants = cva(
  "sv:gap-2 sv:text-sm sv:text-muted-foreground sv:[a]:hover:text-foreground sv:[a]:underline-offset-3 sv:[a]:underline sv:[&_svg:not([class*='size-'])]:size-4 sv:min-h-4 sv:text-left sv:group/marker sv:relative sv:flex sv:w-full sv:items-center",
  {
    variants: {
      variant: {
        default: "",
        separator: "sv:before:h-px sv:before:min-w-0 sv:before:flex-1 sv:before:bg-border sv:after:h-px sv:after:min-w-0 sv:after:flex-1 sv:after:bg-border sv:before:mr-1 sv:after:ml-1",
        border: "sv:border-b sv:border-border sv:pb-2",
      },
    },
  },
)
export type MarkerVariants = VariantProps<typeof markerVariants>
