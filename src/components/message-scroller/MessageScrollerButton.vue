<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import type { HTMLAttributes } from "vue"
import type { MessageScrollerButtonDirection } from "./useMessageScroller.js"
import type { ButtonVariants } from "../button/index.js"
import { ArrowDownIcon } from "@lucide/vue"
import { cn } from "../../lib/cn.js"
import { computed } from "vue"
import { Button } from "../button/index.js"
import { useMessageScroller, useMessageScrollerScrollable } from "./useMessageScroller.js"

defineOptions({ name: "SMessageScrollerButton" })

const props = withDefaults(defineProps<{
  locale?: LocaleValue
  class?: HTMLAttributes["class"]
  direction?: MessageScrollerButtonDirection
  behavior?: ScrollBehavior
  variant?: ButtonVariants["variant"]
  size?: ButtonVariants["size"]
}>(), {
  direction: "end",
  behavior: "smooth",
  variant: "secondary",
  size: "icon-sm",
})
const { messages } = useComponentLocale(() => props.locale)
const { scrollToEnd, scrollToStart } = useMessageScroller()
const scrollable = useMessageScrollerScrollable()

const active = computed(() =>
  props.direction === "start" ? scrollable.value.start : scrollable.value.end)

function onClick(event: MouseEvent) {
  if (!active.value)
    return
  const target = event.currentTarget as HTMLElement | null
  target?.blur()
  if (event.defaultPrevented)
    return
  if (props.direction === "start")
    scrollToStart({ behavior: props.behavior })
  else
    scrollToEnd({ behavior: props.behavior })
}
</script>

<template>
  <Button
    data-sv-ui
    data-slot="message-scroller-button"
    :data-direction="direction"
    :data-active="active ? 'true' : 'false'"
    :variant="variant"
    :size="size"
    :inert="!active"
    :tabindex="active ? undefined : -1"
    :class="cn(
      'sv:absolute sv:inset-s-1/2 sv:-translate-x-1/2 sv:border-border sv:bg-background sv:text-foreground sv:transition-[translate,scale,opacity] sv:duration-200 sv:hover:bg-muted sv:hover:text-foreground sv:data-[active=false]:pointer-events-none sv:data-[active=false]:scale-95 sv:data-[active=false]:opacity-0 sv:data-[active=false]:duration-400 sv:data-[active=false]:ease-[cubic-bezier(0.7,0,0.84,0)] sv:data-[active=true]:translate-y-0 sv:data-[active=true]:scale-100 sv:data-[active=true]:opacity-100 sv:data-[active=true]:ease-[cubic-bezier(0.23,1,0.32,1)] sv:data-[direction=end]:bottom-4 sv:data-[direction=end]:data-[active=false]:translate-y-full sv:data-[direction=start]:top-4 sv:data-[direction=start]:data-[active=false]:-translate-y-full sv:rtl:translate-x-1/2 sv:data-[direction=start]:[&_svg]:rotate-180',
      props.class,
    )"
    @click="onClick"
  >
    <slot>
      <ArrowDownIcon />
      <span data-sv-ui class="sv:sr-only">{{ direction === "end" ? messages.scrollEnd : messages.scrollStart }}</span>
    </slot>
  </Button>
</template>
