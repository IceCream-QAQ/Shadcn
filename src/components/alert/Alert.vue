<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import type { AlertVariants } from "./index.js"
import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import AlertTitle from "./AlertTitle.vue"
import AlertDescription from "./AlertDescription.vue"
import { cn } from "../../lib/cn.js"
import { alertVariants } from "./index.js"

defineOptions({ name: "SAlert" })

const props = defineProps<{
  title?: RenderContent
  description?: RenderContent
  icon?: RenderContent
  class?: HTMLAttributes["class"]
  variant?: AlertVariants["variant"]
}>()
</script>

<template>
  <div
    data-sv-ui
    data-slot="alert"
    :class="cn(alertVariants({ variant }), props.class)"
    role="alert"
  >
    <slot name="icon"><ContentOutlet :content="icon" /></slot>
    <AlertTitle v-if="$slots.title || title != null"><slot name="title"><ContentOutlet :content="title" /></slot></AlertTitle>
    <AlertDescription v-if="$slots.description || $slots.default || description != null"><slot name="description"><slot><ContentOutlet :content="description" /></slot></slot></AlertDescription>
  </div>
</template>
