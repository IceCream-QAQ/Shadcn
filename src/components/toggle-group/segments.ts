import { computed, inject, type InjectionKey } from "vue"
import { cn } from "../../lib/cn.js"
import { toggleVariants, type ToggleVariants } from "../toggle/index.js"

type Orientation = "horizontal" | "vertical"

export const choiceGroupKey: InjectionKey<{ readonly orientation?: Orientation }> = Symbol("choiceGroup")

// A group can contain declarative button children even when its type prop is omitted.
export const choiceGroupClass = "sv:group/toggle-group sv:grid sv:gap-3 sv:has-choice-buttons:flex sv:has-choice-buttons:w-fit sv:has-choice-buttons:items-center sv:has-choice-buttons:gap-0 sv:has-choice-buttons:data-[orientation=vertical]:flex-col sv:has-choice-buttons:data-[orientation=vertical]:items-stretch"

export function segmentItemClasses(variant: ToggleVariants["variant"], size: ToggleVariants["size"], spacing?: number, orientation?: Orientation) {
  return cn(
    toggleVariants({ variant, size }),
    "sv:w-auto sv:min-w-0 sv:shrink-0 sv:px-3 sv:focus:z-10 sv:focus-visible:z-10",
    spacing === 0 && [
      "sv:shadow-none",
      orientation === "vertical"
        ? "sv:not-toggle-item-first:rounded-t-none! sv:not-toggle-item-last:rounded-b-none! sv:data-[variant=outline]:not-toggle-item-first:border-t-0"
        : "sv:not-toggle-item-first:rounded-s-none! sv:not-toggle-item-last:rounded-e-none! sv:data-[variant=outline]:not-toggle-item-first:border-s-0",
    ],
  )
}

export function useChoiceButtonStyle() {
  const group = inject(choiceGroupKey, null)
  const spacing = group ? 0 : undefined
  return { spacing, classes: computed(() => segmentItemClasses("outline", "default", spacing, group?.orientation)) }
}
