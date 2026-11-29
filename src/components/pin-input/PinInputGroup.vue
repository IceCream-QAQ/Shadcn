<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { Primitive, useForwardProps } from "reka-ui"

defineOptions({ name: "SPinInputGroup" })

const props = defineProps<PrimitiveProps & { class?: HTMLAttributes["class"] }>()
const delegatedProps = reactiveOmit(props, "class")
const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <Primitive
    data-sv-ui
    data-slot="pin-input-group"
    v-bind="forwardedProps"
    :class="cn('sv:flex sv:items-center', props.class)"
  >
    <slot />
  </Primitive>
</template>
