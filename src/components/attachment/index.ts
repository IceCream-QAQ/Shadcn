import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as SAttachment, default as Attachment } from "./Attachment.vue"
export { default as SAttachmentAction, default as AttachmentAction } from "./AttachmentAction.vue"
export { default as SAttachmentActions, default as AttachmentActions } from "./AttachmentActions.vue"
export { default as SAttachmentContent, default as AttachmentContent } from "./AttachmentContent.vue"
export { default as SAttachmentDescription, default as AttachmentDescription } from "./AttachmentDescription.vue"
export { default as SAttachmentGroup, default as AttachmentGroup } from "./AttachmentGroup.vue"
export { default as SAttachmentMedia, default as AttachmentMedia } from "./AttachmentMedia.vue"
export { default as SAttachmentTitle, default as AttachmentTitle } from "./AttachmentTitle.vue"
export { default as SAttachmentTrigger, default as AttachmentTrigger } from "./AttachmentTrigger.vue"

export const attachmentVariants = cva(
  "sv:rounded-xl sv:w-fit sv:focus-within:ring-1 sv:focus-within:ring-ring/50 sv:group/attachment sv:relative sv:flex sv:max-w-full sv:min-w-0 sv:shrink-0 sv:flex-wrap sv:border sv:bg-card sv:text-card-foreground sv:transition-colors sv:has-[>a,>button]:hover:bg-muted/50 sv:data-[state=error]:border-destructive/30 sv:data-[state=idle]:border-dashed",
  {
    variants: {
      size: {
        default: "sv:gap-2 sv:has-data-[slot=attachment-content]:px-2.5 sv:has-data-[slot=attachment-content]:py-2 sv:has-data-[slot=attachment-media]:p-2 sv:text-sm",
        sm: "sv:gap-2.5 sv:has-data-[slot=attachment-content]:px-2 sv:has-data-[slot=attachment-content]:py-1.5 sv:has-data-[slot=attachment-media]:p-1.5 sv:text-xs",
        xs: "sv:gap-1.5 sv:has-data-[slot=attachment-content]:px-1.5 sv:has-data-[slot=attachment-content]:py-1 sv:has-data-[slot=attachment-media]:p-1 sv:text-xs sv:rounded-lg",
      },
      orientation: {
        horizontal: "sv:min-w-40 sv:items-center",
        vertical: "sv:w-24 sv:has-data-[slot=attachment-content]:w-30 sv:flex-col",
      },
    },
  },
)

export type AttachmentVariants = VariantProps<typeof attachmentVariants>

export interface AttachmentSlotProps {
  state: "idle" | "uploading" | "processing" | "error" | "done"
}

export const attachmentMediaVariants = cva(
  "sv:bg-muted sv:text-foreground sv:w-10 sv:rounded-lg sv:group-data-[size=sm]/attachment:w-8 sv:group-data-[size=xs]/attachment:w-7 sv:group-data-[size=xs]/attachment:rounded-md sv:[&_svg:not([class*='size-'])]:size-4 sv:group-data-[size=xs]/attachment:[&_svg:not([class*='size-'])]:size-3.5 sv:group-data-[orientation=vertical]/attachment:w-full sv:group-data-[orientation=vertical]/attachment:[&_svg:not([class*='size-'])]:size-6 sv:group-data-[orientation=vertical]/attachment:*:data-[slot=spinner]:size-6! sv:relative sv:flex sv:aspect-square sv:shrink-0 sv:items-center sv:justify-center sv:overflow-hidden sv:group-data-[state=error]/attachment:bg-destructive/10 sv:group-data-[state=error]/attachment:text-destructive sv:[&_svg]:pointer-events-none",
  {
    variants: {
      variant: {
        icon: "",
        image:
          "sv:opacity-60 sv:group-data-[state=idle]/attachment:opacity-100 sv:group-data-[state=done]/attachment:opacity-100 sv:*:[img]:aspect-square sv:*:[img]:w-full sv:*:[img]:object-cover",
      },
    },
    defaultVariants: {
      variant: "icon",
    },
  },
)

export type AttachmentMediaVariants = VariantProps<typeof attachmentMediaVariants>
