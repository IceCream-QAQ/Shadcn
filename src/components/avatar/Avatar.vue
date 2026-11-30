<script setup lang="ts">
import type { HTMLAttributes, ImgHTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { AvatarRoot, type AvatarImageEmits, type AvatarImageProps } from "reka-ui"
import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import AvatarImage from "./AvatarImage.vue"
import AvatarFallback from "./AvatarFallback.vue"

defineOptions({ name: "SAvatar" })

const props = defineProps<{
  src?: string
  alt?: string
  imageProps?: Omit<AvatarImageProps, "src"> & ImgHTMLAttributes
  delayMs?: number
  fallback?: RenderContent
  class?: HTMLAttributes["class"]
}>()
const emit = defineEmits<AvatarImageEmits>()
</script>

<template>
  <AvatarRoot
    data-sv-ui
    data-slot="avatar"
    :class="cn('sv:relative sv:flex sv:size-8 sv:shrink-0 sv:overflow-hidden sv:rounded-full', props.class)"
  >
    <AvatarImage v-if="src" v-bind="imageProps" :src="src" :alt="alt ?? imageProps?.alt ?? ''"
      @loading-status-change="emit('loadingStatusChange', $event)" />
    <AvatarFallback :key="delayMs" :delay-ms="delayMs && delayMs > 0 ? delayMs : undefined">
      <slot name="fallback"><slot><ContentOutlet :content="fallback ?? alt" /></slot></slot>
    </AvatarFallback>
  </AvatarRoot>
</template>
