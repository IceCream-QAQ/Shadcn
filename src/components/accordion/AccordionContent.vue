<script setup lang="ts">
import type { AccordionContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { AccordionContent } from "reka-ui"

defineOptions({ name: "SAccordionContent" })

const props = defineProps<AccordionContentProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <AccordionContent
    data-sv-ui
    data-slot="accordion-content"
    v-bind="delegatedProps"
    class="sv:data-[state=closed]:animate-accordion-up sv:data-[state=open]:animate-accordion-down sv:overflow-hidden sv:text-sm"
  >
    <div data-sv-ui :class="cn('sv:pt-0 sv:pb-4', props.class)">
      <slot />
    </div>
  </AccordionContent>
</template>
