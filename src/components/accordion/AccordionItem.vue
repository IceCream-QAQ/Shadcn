<script setup lang="ts">
import type { AccordionItemProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { AccordionItem, useForwardProps } from "reka-ui"

import type { DisplayAble } from "../../lib/display-able.js"
import { DisplayContent } from "../../lib/display.js"
import AccordionTrigger from "./AccordionTrigger.vue"
import AccordionContent from "./AccordionContent.vue"

defineOptions({ name: "SAccordionItem" })

const props = defineProps<AccordionItemProps & { label?: DisplayAble; content?: DisplayAble; forceMount?: boolean; class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class", "label", "content", "forceMount")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <AccordionItem
    data-sv-ui
    v-slot="slotProps"
    data-slot="accordion-item"
    v-bind="forwardedProps"
    :class="cn('sv:border-b sv:last:border-b-0', props.class)"
  >
    <AccordionTrigger>
      <slot name="label" v-bind="slotProps"><DisplayContent :value="label ?? value" /></slot>
      <template v-if="$slots.icon" #icon><slot name="icon" v-bind="slotProps" /></template>
    </AccordionTrigger>
    <AccordionContent :force-mount="forceMount">
      <slot name="content" v-bind="slotProps"><slot v-bind="slotProps"><DisplayContent :value="content" /></slot></slot>
    </AccordionContent>
  </AccordionItem>
</template>
