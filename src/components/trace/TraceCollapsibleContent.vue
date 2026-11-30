<script setup lang="ts">
import type { CollapsibleContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import CollapsibleContent from "../collapsible/CollapsibleContent.vue"

defineOptions({ name: "STraceCollapsibleContent" })

const props = defineProps<CollapsibleContentProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <CollapsibleContent
    data-sv-ui
    data-slot="trace-collapsible-content"
    v-bind="delegatedProps"
    class="sv:duration-200 sv:min-w-0 sv:overflow-hidden sv:data-[state=closed]:animate-collapsible-up sv:data-[state=open]:animate-collapsible-down"
  >
    <div
      data-sv-ui
      data-slot="trace-collapsible-content-inner"
      :class="cn('sv:mt-2 sv:mb-1 sv:ml-[calc(--spacing(2)-1px)] sv:border-l sv:pr-1 sv:pl-4 sv:leading-relaxed sv:min-w-0 sv:wrap-break-word sv:text-muted-foreground', props.class)"
    >
      <slot />
    </div>
  </CollapsibleContent>
</template>
