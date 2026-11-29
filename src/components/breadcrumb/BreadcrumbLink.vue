<script lang="ts" setup>
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"

defineOptions({ name: "SBreadcrumbLink" })

const props = withDefaults(defineProps<PrimitiveProps & { class?: HTMLAttributes["class"] }>(), {
  as: "a",
})
</script>

<template>
  <Primitive
    data-sv-ui
    data-slot="breadcrumb-link"
    :as="as"
    :as-child="asChild"
    :class="cn('sv:hover:text-foreground sv:transition-colors', props.class)"
  >
    <slot />
  </Primitive>
</template>
