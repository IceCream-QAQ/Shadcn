import type { VariantProps } from "class-variance-authority"
import { cva } from "class-variance-authority"

export { default as SBubble, default as Bubble } from "./Bubble.vue"
export { default as SBubbleContent, default as BubbleContent } from "./BubbleContent.vue"
export { default as SBubbleGroup, default as BubbleGroup } from "./BubbleGroup.vue"
export { default as SBubbleReactions, default as BubbleReactions } from "./BubbleReactions.vue"

export const bubbleVariants = cva(
  "sv:gap-1 sv:data-[align=end]:self-end sv:max-w-[80%] sv:data-[variant=ghost]:max-w-full sv:group-data-[align=end]/message:self-end sv:group/bubble sv:relative sv:flex sv:w-fit sv:min-w-0 sv:flex-col",
  {
    variants: {
      variant: {
        default: "sv:*:data-[slot=bubble-content]:bg-primary sv:*:data-[slot=bubble-content]:text-primary-foreground sv:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-primary/80",
        secondary: "sv:*:data-[slot=bubble-content]:bg-secondary sv:*:data-[slot=bubble-content]:text-secondary-foreground sv:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_oklch,var(--sv-secondary),var(--sv-foreground)_5%)]",
        muted: "sv:*:data-[slot=bubble-content]:bg-muted sv:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-[color-mix(in_oklch,var(--sv-muted),var(--sv-foreground)_5%)]",
        tinted: "sv:*:data-[slot=bubble-content]:bg-[oklch(from_var(--sv-primary)_0.93_calc(c*0.4)_h)] sv:dark:*:data-[slot=bubble-content]:bg-[oklch(from_var(--sv-primary)_0.3_calc(c*0.4)_h)] sv:*:data-[slot=bubble-content]:text-foreground sv:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-[oklch(from_var(--sv-primary)_0.88_calc(c*0.5)_h)] sv:dark:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-[oklch(from_var(--sv-primary)_0.35_calc(c*0.5)_h)]",
        outline: "sv:*:data-[slot=bubble-content]:bg-background sv:*:data-[slot=bubble-content]:border-border sv:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-muted sv:[&>[data-slot=bubble-content]:is(button,a):hover]:text-foreground sv:dark:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-input/30",
        ghost: "sv:*:data-[slot=bubble-content]:rounded-none sv:*:data-[slot=bubble-content]:bg-transparent sv:*:data-[slot=bubble-content]:p-0 sv:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-muted sv:[&>[data-slot=bubble-content]:is(button,a):hover]:text-foreground sv:dark:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-muted/50 sv:border-none",
        destructive: "sv:*:data-[slot=bubble-content]:bg-destructive/10 sv:dark:*:data-[slot=bubble-content]:bg-destructive/20 sv:*:data-[slot=bubble-content]:text-destructive sv:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-destructive/20 sv:dark:[&>[data-slot=bubble-content]:is(button,a):hover]:bg-destructive/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)
export type BubbleVariants = VariantProps<typeof bubbleVariants>

export const bubbleReactionsVariants = cva(
  "sv:rounded-full sv:ring-3 sv:ring-card sv:bg-muted sv:shrink-0 sv:gap-1 sv:px-1.5 sv:py-0.5 sv:has-[button]:p-0 sv:text-sm sv:absolute sv:z-10 sv:flex sv:w-fit sv:items-center sv:justify-center",
  {
    variants: {
      side: {
        top: "sv:top-0 sv:-translate-y-3/4",
        bottom: "sv:bottom-0 sv:translate-y-3/4",
      },
      align: {
        start: "sv:left-3",
        end: "sv:right-3",
      },
    },
    defaultVariants: {
      side: "bottom",
      align: "end",
    },
  },
)
export type BubbleReactionsVariants = VariantProps<typeof bubbleReactionsVariants>
