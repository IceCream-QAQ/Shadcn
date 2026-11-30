<script setup lang="ts">
import type { TooltipContentProps, TooltipRootEmits, TooltipRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { TooltipRoot, injectTooltipProviderContext, Slot, useForwardPropsEmits } from "reka-ui"
import { ContentOutlet, useHasContent, type RenderContent } from "../../lib/render-content.js"
import TooltipTrigger from "./TooltipTrigger.vue"
import TooltipContent from "./TooltipContent.vue"
import TooltipProvider from "./TooltipProvider.vue"

defineOptions({ name: "STooltip", inheritAttrs: false })
type Scope = { open: boolean }
const props = defineProps<TooltipRootProps & {
  content?: RenderContent<Scope>
  contentProps?: TooltipContentProps & HTMLAttributes
}>()
const emits = defineEmits<TooltipRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, "content", "contentProps"), emits)
const has = useHasContent(props)
const Provider = injectTooltipProviderContext(null) ? Slot : TooltipProvider
</script>

<template>
  <Provider>
    <TooltipRoot v-slot="scope" data-sv-ui data-slot="tooltip" v-bind="{ ...$attrs, ...forwarded }">
      <template v-if="$slots.trigger || contentProps || has('content')">
        <TooltipTrigger v-if="$slots.trigger" as-child>
          <slot name="trigger" v-bind="scope" />
        </TooltipTrigger>
        <TooltipContent v-bind="contentProps">
          <slot name="content" v-bind="scope">
            <slot v-bind="scope"><ContentOutlet :content="content" :scope="scope" /></slot>
          </slot>
        </TooltipContent>
      </template>
      <slot v-else v-bind="scope" />
    </TooltipRoot>
  </Provider>
</template>
