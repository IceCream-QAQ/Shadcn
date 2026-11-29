<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { MinusIcon } from "@lucide/vue"
import { useForwardProps } from "reka-ui"

defineOptions({ name: "SInputOtpSeparator" })

const props = defineProps<{ class?: HTMLAttributes["class"] }>()

const forwarded = useForwardProps(props)
</script>

<template>
  <div
    data-sv-ui
    data-slot="input-otp-separator"
    role="separator"
    v-bind="forwarded"
  >
    <slot>
      <MinusIcon />
    </slot>
  </div>
</template>
