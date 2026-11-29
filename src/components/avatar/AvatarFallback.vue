<script setup lang="ts">
import type { AvatarFallbackProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { AvatarFallback } from "reka-ui"

defineOptions({ name: "SAvatarFallback" })

const props = defineProps<AvatarFallbackProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <AvatarFallback
    data-sv-ui
    data-slot="avatar-fallback"
    v-bind="delegatedProps"
    :class="cn('sv:bg-muted sv:flex sv:size-full sv:items-center sv:justify-center sv:rounded-full', props.class)"
  >
    <slot />
  </AvatarFallback>
</template>
