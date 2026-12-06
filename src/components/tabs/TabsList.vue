<script setup lang="ts">
import type { TabsListProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { TabsList } from "reka-ui"

defineOptions({ name: "STabsList" })

const props = defineProps<TabsListProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <TabsList
    data-sv-ui
    data-slot="tabs-list"
    data-variant="default"
    v-bind="delegatedProps"
    :class="cn(
      'sv:bg-muted sv:text-muted-foreground sv:inline-flex sv:h-9 sv:w-fit sv:items-center sv:justify-center sv:rounded-lg sv:p-0.75 sv:aria-[orientation=vertical]:h-auto sv:aria-[orientation=vertical]:shrink-0 sv:aria-[orientation=vertical]:flex-col sv:aria-[orientation=vertical]:items-stretch',
      props.class,
    )"
  >
    <slot />
  </TabsList>
</template>
