<script setup lang="ts">
import type { CollapsibleContentProps, CollapsibleRootEmits, CollapsibleRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { CollapsibleRoot, useForwardPropsEmits } from "reka-ui"
import { ContentOutlet, useHasContent, type RenderContent } from "../../lib/render-content.js"
import CollapsibleTrigger from "./CollapsibleTrigger.vue"
import CollapsibleContent from "./CollapsibleContent.vue"

defineOptions({ name: "SCollapsible" })
type Scope = { open: boolean }
const props = defineProps<CollapsibleRootProps & {
  content?: RenderContent<Scope>
  contentProps?: CollapsibleContentProps & HTMLAttributes
}>()
const emits = defineEmits<CollapsibleRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, "content", "contentProps"), emits)
const has = useHasContent(props)
</script>

<template>
  <CollapsibleRoot v-slot="scope" data-sv-ui data-slot="collapsible" v-bind="forwarded">
    <template v-if="$slots.trigger || contentProps || has('content')">
      <CollapsibleTrigger v-if="$slots.trigger" as-child>
        <slot name="trigger" v-bind="scope" />
      </CollapsibleTrigger>
      <CollapsibleContent v-bind="contentProps">
        <slot name="content" v-bind="scope">
          <slot v-bind="scope"><ContentOutlet :content="content" :scope="scope" /></slot>
        </slot>
      </CollapsibleContent>
    </template>
    <slot v-else v-bind="scope" />
  </CollapsibleRoot>
</template>
