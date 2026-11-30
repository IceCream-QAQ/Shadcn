<script setup lang="ts">
import type { PopoverContentProps, PopoverRootEmits, PopoverRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { PopoverRoot, useForwardPropsEmits } from "reka-ui"
import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import PopoverAnchor from "./PopoverAnchor.vue"
import PopoverTrigger from "./PopoverTrigger.vue"
import PopoverContent from "./PopoverContent.vue"

defineOptions({ name: "SPopover" })
type Scope = { open: boolean; close: () => void }
const props = defineProps<PopoverRootProps & {
  content?: RenderContent<Scope>
  contentProps?: PopoverContentProps & HTMLAttributes
}>()
const emits = defineEmits<PopoverRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, "content", "contentProps"), emits)
</script>

<template>
  <PopoverRoot v-slot="scope" data-sv-ui data-slot="popover" v-bind="forwarded">
    <PopoverAnchor v-if="$slots.anchor" as-child><slot name="anchor" v-bind="scope" /></PopoverAnchor>
    <PopoverTrigger v-if="$slots.trigger" as-child>
      <slot name="trigger" v-bind="scope" />
    </PopoverTrigger>
    <PopoverContent v-bind="contentProps">
      <slot name="content" v-bind="scope">
        <slot v-bind="scope"><ContentOutlet :content="content" :scope="scope" /></slot>
      </slot>
    </PopoverContent>
  </PopoverRoot>
</template>
