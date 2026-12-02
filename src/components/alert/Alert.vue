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
    :class="cn(
      alertVariants({ variant }),
      'sv:grid-cols-1 sv:has-[>[data-slot=alert-icon]:not(:empty)]:grid-cols-[auto_minmax(0,1fr)] sv:has-[>[data-slot=alert-icon]:not(:empty)]:gap-x-3',
      props.class,
    )"
    role="alert"
  >
    <div
      v-if="$slots.icon || icon != null"
      data-sv-ui data-slot="alert-icon"
      class="sv:row-span-2 sv:inline-flex sv:items-center sv:translate-y-0.5 sv:leading-none sv:empty:hidden sv:[&_svg:not([class*=size-])]:size-4"
    >
      <slot name="icon"><ContentOutlet :content="icon" /></slot>
    </div>
    <AlertTitle v-if="$slots.title || title != null"><slot name="title"><ContentOutlet :content="title" /></slot></AlertTitle>
    <AlertDescription v-if="$slots.description || $slots.default || description != null"><slot name="description"><slot><ContentOutlet :content="description" /></slot></slot></AlertDescription>
  </div>
</template>
