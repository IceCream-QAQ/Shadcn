<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { AvatarRoot } from "reka-ui"
import { ContentOutlet, useHasContent, type RenderContent } from "../../lib/render-content.js"
import AvatarImage from "./AvatarImage.vue"
import AvatarFallback from "./AvatarFallback.vue"

defineOptions({ name: "SAvatar" })

const props = defineProps<{
  src?: string
  alt?: string
  fallback?: RenderContent
  class?: HTMLAttributes["class"]
}>()
const has = useHasContent(props)
</script>

<template>
  <AvatarRoot
    data-sv-ui
    data-slot="avatar"
    :class="cn('sv:relative sv:flex sv:size-8 sv:shrink-0 sv:overflow-hidden sv:rounded-full', props.class)"
  >
    <template v-if="src != null || has('fallback')">
      <AvatarImage v-if="src" :src="src" :alt="alt ?? ''" />
      <AvatarFallback><slot name="fallback"><ContentOutlet :content="fallback ?? alt" /></slot></AvatarFallback>
    </template>
    <slot v-else />
  </AvatarRoot>
</template>
