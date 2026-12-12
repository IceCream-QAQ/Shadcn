<script setup lang="ts">
import { computed, provide, type HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import FieldLegend from "./FieldLegend.vue"
import type { FieldVariants } from "./index.js"
import { fieldLayoutKey } from "./layout.js"
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"

defineOptions({ name: "SFieldSet" })

const props = defineProps<{
  locale?: LocaleValue
  legend?: RenderContent
  legendVariant?: "legend" | "label"
  class?: HTMLAttributes["class"]
  labelWidth?: number | string
  orientation?: FieldVariants["orientation"]
}>()
useComponentLocale(() => props.locale)
const layout = computed(() => ({ hasColumn: props.labelWidth != null, orientation: props.orientation ?? (props.labelWidth != null ? "responsive" : undefined) }))
provide(fieldLayoutKey, layout)
defineSlots<{ default?(): any; legend?(): any; actions?(): any }>()
</script>

<template>
  <fieldset
    data-sv-ui
    data-slot="field-set"
    :style="{ '--sv-field-label-width': typeof labelWidth === 'number' ? labelWidth + 'px' : labelWidth }"
    :class="cn(
      'sv:group/field-group sv:@container/sv-field-group sv:flex sv:w-full sv:min-w-0 sv:flex-col sv:gap-6',
      'sv:has-[>[data-slot=checkbox-group]]:gap-3 sv:has-[>[data-slot=radio-group]]:gap-3',
      props.class,
    )"
  >
    <FieldLegend v-if="$slots.legend || legend != null" :variant="legendVariant"><slot name="legend"><ContentOutlet :content="legend" /></slot></FieldLegend>
    <slot />
    <div v-if="$slots.actions" data-sv-ui data-slot="field-actions" :data-label-column="layout.hasColumn ? layout.orientation : undefined" class="sv:flex sv:flex-wrap sv:gap-2"><slot name="actions" /></div>
  </fieldset>
</template>
