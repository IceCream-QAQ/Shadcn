<script setup lang="ts">
import { reactiveOmit } from "@vueuse/core"
import type { AccordionRootEmits, AccordionRootProps } from "reka-ui"
import {
  AccordionRoot,
  useForwardPropsEmits,
} from "reka-ui"

import type { PanelItem } from "../../lib/collection.js"
import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import AccordionItem from "./AccordionItem.vue"
import { declarationNodes, RenderNodes } from "../../lib/declaration-nodes.js"
import { DisplayContent } from "../../lib/display.js"

defineOptions({ name: "SAccordion" })

const props = defineProps<AccordionRootProps & {
  items?: readonly PanelItem<string>[]
  renderLabel?: RenderContent<{ item: PanelItem<string> }>
}>()
defineSlots<{ default?(scope: { modelValue?: AccordionRootProps["modelValue"] }): any; label?(scope: { item: PanelItem<string> }): any; content?(scope: { item: PanelItem<string> }): any }>()
const emits = defineEmits<AccordionRootEmits>()

const forwarded = useForwardPropsEmits(reactiveOmit(props, "items", "renderLabel"), emits)
</script>

<template>
  <AccordionRoot v-slot="scope" data-sv-ui data-slot="accordion" v-bind="forwarded">
    <RenderNodes v-if="$slots.default" :nodes="declarationNodes($slots.default(scope), [AccordionItem])" />
    <template v-else>
      <AccordionItem v-for="item in items" :key="item.value" :value="item.value"
        :disabled="item.disabled" :force-mount="item.forceMount">
        <template #label><slot name="label" :item="item">
          <ContentOutlet v-if="renderLabel != null" :content="renderLabel" :scope="{ item }" />
          <DisplayContent v-else :value="item.label" />
        </slot></template>
        <slot name="content" :item="item"><ContentOutlet :content="item.content" :scope="{ item }" /></slot>
      </AccordionItem>
    </template>
  </AccordionRoot>
</template>
