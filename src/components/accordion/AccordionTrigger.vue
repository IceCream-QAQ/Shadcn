<script setup lang="ts">
import type { AccordionTriggerProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { ChevronDown } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  AccordionHeader,
  AccordionTrigger,
} from "reka-ui"

defineOptions({ name: "SAccordionTrigger" })

const props = defineProps<AccordionTriggerProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <AccordionHeader data-sv-ui class="sv:flex">
    <AccordionTrigger
      data-sv-ui
      data-slot="accordion-trigger"
      v-bind="delegatedProps"
      :class="
        cn(
          'sv:focus-visible:border-ring sv:focus-visible:ring-ring/50 sv:flex sv:flex-1 sv:items-start sv:justify-between sv:gap-4 sv:rounded-md sv:py-4 sv:text-left sv:text-sm sv:font-medium sv:transition-all sv:outline-none sv:hover:underline sv:focus-visible:ring-3 sv:disabled:pointer-events-none sv:disabled:opacity-50 sv:[&[data-state=open]>svg]:rotate-180',
          props.class,
        )
      "
    >
      <slot />
      <slot name="icon">
        <ChevronDown
          data-sv-ui
          class="sv:text-muted-foreground sv:pointer-events-none sv:size-4 sv:shrink-0 sv:translate-y-0.5 sv:transition-transform sv:duration-200"
        />
      </slot>
    </AccordionTrigger>
  </AccordionHeader>
</template>
