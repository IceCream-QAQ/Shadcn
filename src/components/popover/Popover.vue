<script setup lang="ts">
import type { PopoverContentProps, PopoverRootEmits, PopoverRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { PopoverRoot, useForwardPropsEmits } from "reka-ui"
import { ContentOutlet, useHasContent, type RenderContent } from "../../lib/render-content.js"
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
const has = useHasContent(props)
</script>

<template>
  <PopoverRoot v-slot="scope" data-sv-ui data-slot="popover" v-bind="forwarded">
    <template v-if="$slots.trigger || contentProps || has('content')">
      <PopoverTrigger v-if="$slots.trigger" as-child>
        <slot name="trigger" v-bind="scope" />
      </PopoverTrigger>
      <PopoverContent v-bind="contentProps">
        <slot name="content" v-bind="scope">
          <slot v-bind="scope"><ContentOutlet :content="content" :scope="scope" /></slot>
        </slot>
      </PopoverContent>
    </template>
    <slot v-else v-bind="scope" />
  </PopoverRoot>
</template>
