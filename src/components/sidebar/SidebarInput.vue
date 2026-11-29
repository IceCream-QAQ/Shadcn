<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Input } from "../input/index.js"

defineOptions({ name: "SSidebarInput" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <Input
    data-sv-ui
    data-slot="sidebar-input"
    data-sidebar="input"
    :class="cn(
      'sv:bg-background sv:h-8 sv:w-full sv:shadow-none',
      props.class,
    )"
  >
    <slot />
  </Input>
</template>
