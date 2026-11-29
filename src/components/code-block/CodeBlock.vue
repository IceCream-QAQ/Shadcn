<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import type { CodeBlockVariants } from "./index.js"
import { cn } from "../../lib/cn.js"
import { codeBlockVariants } from "./index.js"

defineOptions({ name: "SCodeBlock" })

const props = withDefaults(defineProps<{
  variant?: CodeBlockVariants["variant"]
  size?: "default" | "sm"
  class?: HTMLAttributes["class"]
}>(), {
  variant: "default",
  size: "default",
})
</script>

<template>
  <div
    data-sv-ui
    data-slot="code-block"
    :data-variant="variant"
    :data-size="size"
    :class="cn(codeBlockVariants({ variant }), props.class)"
  >
    <slot />
  </div>
</template>
