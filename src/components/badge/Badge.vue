<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import type { BadgeVariants } from "./index.js"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"
import { badgeVariants } from "./index.js"

defineOptions({ name: "SBadge" })

const props = defineProps<PrimitiveProps & {
  variant?: BadgeVariants["variant"]
  class?: HTMLAttributes["class"]
}>()

const delegatedProps = reactiveOmit(props, "class")
</script>

<template>
  <Primitive
    data-sv-ui
    data-sv-part="badge"
    data-slot="badge"
    :class="cn(badgeVariants({ variant }), props.class)"
    v-bind="delegatedProps"
  >
    <slot />
  </Primitive>
</template>
