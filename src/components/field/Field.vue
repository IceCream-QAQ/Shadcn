<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import type { FieldVariants } from "./index.js"
import { cn } from "../../lib/cn.js"
import { fieldVariants } from "./index.js"

defineOptions({ name: "SField" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
  orientation?: FieldVariants["orientation"]
}>()
</script>

<template>
  <div
    data-sv-ui
    role="group"
    data-slot="field"
    :data-orientation="orientation"
    :class="cn(
      fieldVariants({ orientation }),
      props.class,
    )"
  >
    <slot />
  </div>
</template>
