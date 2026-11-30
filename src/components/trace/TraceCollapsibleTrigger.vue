<script setup lang="ts">
import type { CollapsibleTriggerProps } from "reka-ui"

import type { HTMLAttributes } from "vue"
import { ChevronRightIcon } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import CollapsibleTrigger from "../collapsible/CollapsibleTrigger.vue"
import TraceIcon from "./TraceIcon.vue"

defineOptions({ name: "STraceCollapsibleTrigger" })

const props = defineProps<CollapsibleTriggerProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <CollapsibleTrigger
    data-sv-ui
    data-slot="trace-collapsible-trigger"
    v-bind="delegatedProps"
    :class="cn(
      'sv:gap-1 sv:rounded-md sv:focus-visible:ring-3 sv:focus-visible:ring-ring/50 sv:group/trace-collapsible-trigger sv:flex sv:w-fit sv:max-w-full sv:min-w-0 sv:cursor-pointer sv:items-center sv:text-left sv:text-muted-foreground sv:transition-colors sv:outline-none sv:hover:text-foreground sv:has-[[data-status=error]]:text-destructive',
      props.class,
    )"
  >
    <slot />
    <TraceIcon data-sv-ui class="sv:transition-transform sv:group-aria-expanded/trace-collapsible-trigger:rotate-90">
      <ChevronRightIcon />
    </TraceIcon>
  </CollapsibleTrigger>
</template>
