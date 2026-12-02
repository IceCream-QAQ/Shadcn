<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import FieldLegend from "./FieldLegend.vue"

defineOptions({ name: "SFieldSet" })

const props = defineProps<{
  legend?: RenderContent
  legendVariant?: "legend" | "label"
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <fieldset
    data-sv-ui
    data-slot="field-set"
    :class="cn(
      'sv:group/field-group sv:@container/sv-field-group sv:flex sv:w-full sv:min-w-0 sv:flex-col sv:gap-6',
      'sv:has-[>[data-slot=checkbox-group]]:gap-3 sv:has-[>[data-slot=radio-group]]:gap-3',
      props.class,
    )"
  >
    <FieldLegend v-if="$slots.legend || legend != null" :variant="legendVariant"><slot name="legend"><ContentOutlet :content="legend" /></slot></FieldLegend>
    <slot />
  </fieldset>
</template>
