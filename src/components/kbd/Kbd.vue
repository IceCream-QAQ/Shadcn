<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

import type { DisplayAble } from "../../lib/display-able.js"
import { DisplayContent } from "../../lib/display.js"
import KbdGroup from "./KbdGroup.vue"

defineOptions({ name: "SKbd" })

const props = defineProps<{
  keys?: readonly DisplayAble[]
  separator?: DisplayAble
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <KbdGroup v-if="keys" :class="props.class">
    <template v-for="(key, index) in keys" :key="index">
      <span v-if="index" aria-hidden="true"><slot name="separator" :index="index"><DisplayContent :value="separator ?? '+'" /></slot></span>
      <Kbd><slot name="key" :value="key" :index="index"><DisplayContent :value="key" /></slot></Kbd>
    </template>
  </KbdGroup>
  <kbd v-else
    data-sv-ui
    :class="cn(
      'sv:bg-muted sv:text-muted-foreground sv:pointer-events-none sv:inline-flex sv:h-5 sv:w-fit sv:min-w-5 sv:items-center sv:justify-center sv:gap-1 sv:rounded-sm sv:px-1 sv:font-sans sv:text-xs sv:font-medium sv:select-none',
      `sv:[&_svg:not([class*='size-'])]:size-3`,
      'sv:[[data-slot=tooltip-content]_&]:bg-background/20 sv:[[data-slot=tooltip-content]_&]:text-background sv:dark:[[data-slot=tooltip-content]_&]:bg-background/10',
      props.class,
    )"
  >
    <slot />
  </kbd>
</template>
