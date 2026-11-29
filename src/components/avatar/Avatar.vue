<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { AvatarRoot } from "reka-ui"

defineOptions({ name: "SAvatar" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <AvatarRoot
    data-sv-ui
    data-slot="avatar"
    :class="cn('sv:relative sv:flex sv:size-8 sv:shrink-0 sv:overflow-hidden sv:rounded-full', props.class)"
  >
    <slot />
  </AvatarRoot>
</template>
