<script setup lang="ts">
import type { SelectTriggerProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { ChevronDown } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { SelectIcon, SelectTrigger, useForwardProps } from "reka-ui"

defineOptions({ name: "SSelectTrigger" })

const props = withDefaults(
  defineProps<SelectTriggerProps & { class?: HTMLAttributes["class"], size?: "sm" | "default" }>(),
  { size: "default" },
)

const delegatedProps = reactiveOmit(props, "class", "size")
const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <SelectTrigger
    data-sv-ui
    data-sv-part="select-trigger"
    data-slot="select-trigger"
    :data-size="size"
    v-bind="forwardedProps"
    :class="cn(
      `sv:border-input sv:data-[placeholder]:text-muted-foreground sv:[&_svg:not([class*='text-'])]:text-muted-foreground sv:focus-visible:border-ring sv:focus-visible:ring-ring/50 sv:aria-invalid:ring-destructive/20 sv:dark:aria-invalid:ring-destructive/40 sv:aria-invalid:border-destructive sv:dark:bg-input/30 sv:dark:hover:bg-input/50 sv:flex sv:w-fit sv:items-center sv:justify-between sv:gap-2 sv:rounded-md sv:border sv:bg-transparent sv:px-3 sv:py-2 sv:text-sm sv:whitespace-nowrap sv:shadow-xs sv:transition-[color,box-shadow] sv:outline-none sv:focus-visible:ring-3 sv:disabled:cursor-not-allowed sv:disabled:opacity-50 sv:data-[size=default]:h-9 sv:data-[size=sm]:h-8 sv:*:data-[slot=select-value]:line-clamp-1 sv:*:data-[slot=select-value]:flex sv:*:data-[slot=select-value]:items-center sv:*:data-[slot=select-value]:gap-2 sv:[&_svg]:pointer-events-none sv:[&_svg]:shrink-0 sv:[&_svg:not([class*='size-'])]:size-4`,
      props.class,
    )"
  >
    <slot />
    <SelectIcon as-child>
      <ChevronDown data-sv-ui data-slot="select-trigger-icon" class="sv:size-4 sv:opacity-[var(--sv-select-icon-opacity,1)]" />
    </SelectIcon>
  </SelectTrigger>
</template>
