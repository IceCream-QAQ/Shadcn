<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { useForwardProps } from "reka-ui"

defineOptions({ name: "SInputOtpGroup" })

const props = defineProps<{ class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <div
    data-sv-ui
    data-slot="input-otp-group"
    v-bind="forwarded"
    :class="cn('sv:flex sv:min-w-0 sv:items-center', props.class)"
  >
    <slot />
  </div>
</template>
