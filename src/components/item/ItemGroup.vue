<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SItemGroup" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div
    data-sv-ui
    role="list"
    data-slot="item-group"
    :class="cn('sv:group/item-group sv:flex sv:flex-col', props.class)"
  >
    <slot />
  </div>
</template>
