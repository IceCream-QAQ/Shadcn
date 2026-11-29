<script setup lang="ts">
import type { PinInputInputProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { PinInputInput, useForwardProps } from "reka-ui"

defineOptions({ name: "SPinInputSlot" })

const props = defineProps<PinInputInputProps & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class")

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <PinInputInput
    data-sv-ui
    data-slot="pin-input-slot"
    v-bind="forwardedProps"
    :class="cn('sv:border-input sv:focus:border-ring sv:focus:ring-ring/50 sv:focus:aria-invalid:ring-destructive/20 sv:dark:bg-input/30 sv:dark:focus:aria-invalid:ring-destructive/40 sv:aria-invalid:border-destructive sv:focus:aria-invalid:border-destructive sv:relative sv:flex sv:h-9 sv:w-9 sv:items-center sv:justify-center sv:border-y sv:border-r sv:text-sm sv:shadow-xs sv:transition-all sv:outline-none sv:text-center sv:first:rounded-l-md sv:first:border-l sv:last:rounded-r-md sv:focus:z-10 sv:focus:ring-3', props.class)"
  />
</template>
