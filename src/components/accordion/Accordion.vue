<script setup lang="ts">
import { reactiveOmit } from "@vueuse/core"
import type { AccordionRootEmits, AccordionRootProps } from "reka-ui"
import {
  AccordionRoot,
  useForwardPropsEmits,
} from "reka-ui"

import type { CollectionItem } from "../../lib/collection.js"
import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import AccordionItem from "./AccordionItem.vue"
import AccordionTrigger from "./AccordionTrigger.vue"
import AccordionContent from "./AccordionContent.vue"

defineOptions({ name: "SAccordion" })

const props = defineProps<AccordionRootProps & {
  items?: readonly CollectionItem<string>[]
  renderLabel?: RenderContent<{ item: CollectionItem<string> }>
}>()
const emits = defineEmits<AccordionRootEmits>()

const forwarded = useForwardPropsEmits(reactiveOmit(props, "items", "renderLabel"), emits)
</script>

<template>
  <AccordionRoot v-slot="slotProps" data-sv-ui data-slot="accordion" v-bind="forwarded">
    <slot v-bind="slotProps">
      <AccordionItem v-for="item in items" :key="item.value" :value="item.value" :disabled="item.disabled">
        <AccordionTrigger><slot name="label" :item="item"><ContentOutlet :content="renderLabel ?? item.label" :scope="{ item }" /></slot></AccordionTrigger>
        <AccordionContent><slot name="content" :item="item"><ContentOutlet :content="item.content" :scope="{ item }" /></slot></AccordionContent>
      </AccordionItem>
    </slot>
  </AccordionRoot>
</template>
