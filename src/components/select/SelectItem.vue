<script setup lang="ts">
import type { SelectItemProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { Check } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  useForwardProps,
} from "reka-ui"

defineOptions({ name: "SSelectItem" })

const props = defineProps<SelectItemProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <SelectItem
    data-sv-ui
    data-slot="select-item"
    v-bind="forwardedProps"
    :class="
      cn(
        `sv:focus:bg-accent sv:focus:text-accent-foreground sv:[&_svg:not([class*='text-'])]:text-muted-foreground sv:relative sv:flex sv:w-full sv:cursor-default sv:items-center sv:gap-2 sv:rounded-sm sv:py-1.5 sv:pr-8 sv:pl-2 sv:text-sm sv:outline-hidden sv:select-none sv:data-[disabled]:pointer-events-none sv:data-[disabled]:opacity-50 sv:[&_svg]:pointer-events-none sv:[&_svg]:shrink-0 sv:[&_svg:not([class*='size-'])]:size-4 sv:*:[span]:last:flex sv:*:[span]:last:items-center sv:*:[span]:last:gap-2`,
        props.class,
      )
    "
  >
    <span data-sv-ui class="sv:absolute sv:right-2 sv:flex sv:size-3.5 sv:items-center sv:justify-center">
      <SelectItemIndicator>
        <slot name="indicator-icon">
          <Check data-sv-ui class="sv:size-4" />
        </slot>
      </SelectItemIndicator>
    </span>

    <SelectItemText>
      <slot />
    </SelectItemText>
  </SelectItem>
</template>
