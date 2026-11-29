<script setup lang="ts">
import type { TabsTriggerProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { TabsTrigger, useForwardProps } from "reka-ui"

defineOptions({ name: "STabsTrigger" })

const props = defineProps<TabsTriggerProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <TabsTrigger
    data-sv-ui
    data-slot="tabs-trigger"
    :class="cn(
      `sv:data-[state=active]:bg-background sv:dark:data-[state=active]:text-foreground sv:focus-visible:border-ring sv:focus-visible:ring-ring/50 sv:focus-visible:outline-ring sv:dark:data-[state=active]:border-input sv:dark:data-[state=active]:bg-input/30 sv:text-foreground sv:dark:text-muted-foreground sv:inline-flex sv:h-[calc(100%-1px)] sv:flex-1 sv:items-center sv:justify-center sv:gap-1.5 sv:rounded-md sv:border sv:border-transparent sv:px-2 sv:py-1 sv:text-sm sv:font-medium sv:whitespace-nowrap sv:transition-[color,box-shadow] sv:focus-visible:ring-3 sv:focus-visible:outline-1 sv:disabled:pointer-events-none sv:disabled:opacity-50 sv:data-[state=active]:shadow-sm sv:[&_svg]:pointer-events-none sv:[&_svg]:shrink-0 sv:[&_svg:not([class*='size-'])]:size-4`,
      props.class,
    )"
    v-bind="forwardedProps"
  >
    <slot />
  </TabsTrigger>
</template>
