import { h, normalizeClass, type HTMLAttributes, type VNode, type VNodeChild } from "vue"
import { cn } from "../../lib/cn.js"

export const addonPositions = ["top", "prefix", "suffix", "bottom"] as const
export type AddonPosition = typeof addonPositions[number]

const addons = {
  top: { align: "block-start", classes: "sv:col-span-3 sv:row-start-1 sv:px-3 sv:pt-3" },
  prefix: { align: "inline-start", classes: "sv:col-start-1 sv:row-start-2 sv:pl-3" },
  suffix: { align: "inline-end", classes: "sv:col-start-3 sv:row-start-2 sv:pr-3" },
  bottom: { align: "block-end", classes: "sv:col-span-3 sv:row-start-3 sv:px-3 sv:pb-3" },
}

function focusFromAddon(event: MouseEvent) {
  if (event.defaultPrevented || !(event.target instanceof Element)) return
  const addon = event.currentTarget as HTMLElement
  const interactive = event.target.closest('a[href],button,input,select,textarea,label,summary,[tabindex],[contenteditable="true"],[role="button"],[role="combobox"]')
  if (interactive && addon.contains(interactive)) return
  const control = addon.parentElement?.querySelector<HTMLElement>(':scope > :not([data-slot="input-group-addon"])')
  const editable = 'input:not([type=hidden]),textarea,select,button,[tabindex],[contenteditable="true"]'
  if (control?.matches(editable)) control.focus()
  else control?.querySelector<HTMLElement>(editable)?.focus()
}

export function renderTextControlFrame(
  control: VNodeChild, attrs: Pick<HTMLAttributes, "class" | "style">, tag: "input" | "textarea",
  content: (position: AddonPosition) => VNode[] | undefined,
) {
  function addon(position: AddonPosition) {
    const children = content(position)
    if (!children) return null
    const { align, classes } = addons[position]
    return h("div", {
      key: position, "data-sv-ui": "", "data-slot": "input-group-addon", "data-align": align,
      class: cn("sv:text-muted-foreground sv:flex sv:min-w-0 sv:cursor-text sv:items-center sv:gap-2 sv:py-1.5 sv:text-sm sv:font-medium sv:[&>svg:not([class*='size-'])]:size-4", classes),
      onClick: focusFromAddon,
    }, children)
  }
  const top = addon("top")
  const bottom = addon("bottom")
  return h("div", {
    role: "group", "data-sv-ui": "", "data-slot": "input-group", "data-sv-class": normalizeClass(attrs.class) || undefined,
    style: attrs.style,
    class: cn(
      "sv:group/input-group sv:relative sv:grid sv:w-full sv:min-w-0 sv:grid-cols-[auto_minmax(0,1fr)_auto] sv:grid-rows-[auto_minmax(0,1fr)_auto] sv:items-center sv:rounded-md sv:border sv:border-input sv:shadow-xs sv:dark:bg-input/30",
      "sv:[&>:not([data-slot=input-group-addon])]:col-start-2 sv:[&>:not([data-slot=input-group-addon])]:row-start-2",
      "sv:has-[[data-slot=input-group-control]:focus-visible]:border-ring sv:has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50 sv:has-[[data-slot=input-group-control]:focus-visible]:ring-3",
      "sv:has-[[data-slot=input-group-control][aria-invalid=true]]:border-destructive sv:has-[[data-slot=input-group-control][aria-invalid=true]]:ring-destructive/20",
      tag === "textarea" || top || bottom ? "sv:h-auto!" : "sv:h-9 sv:[&>[data-slot=input-group-control]]:h-full",
      attrs.class,
    ),
  }, [top, addon("prefix"), control, addon("suffix"), bottom])
}
