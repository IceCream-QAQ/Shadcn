<script setup lang="ts" generic="Type extends 'text' | 'number' = 'text'">
import type { PinInputRootEmits, PinInputRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { PinInputRoot, useForwardPropsEmits } from "reka-ui"

defineOptions({ name: "SPinInput" })

const props = withDefaults(defineProps<PinInputRootProps<Type> & { class?: HTMLAttributes["class"] }>(), {
  otp: true,
})
const emits = defineEmits<PinInputRootEmits<Type>>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <PinInputRoot
    data-sv-ui
    :otp="props.otp"
    data-slot="pin-input"
    v-bind="forwarded" :class="cn('sv:flex sv:items-center sv:gap-2 sv:has-disabled:opacity-50 sv:disabled:cursor-not-allowed', props.class)"
  >
    <slot />
  </PinInputRoot>
</template>
