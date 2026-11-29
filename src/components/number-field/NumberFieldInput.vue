<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { NumberFieldInput } from "reka-ui"

defineOptions({ name: "SNumberFieldInput" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <NumberFieldInput
    data-sv-ui
    data-slot="input"
    :class="cn('sv:flex sv:h-9 sv:w-full sv:rounded-md sv:border sv:border-input sv:bg-transparent sv:py-1 sv:text-sm sv:text-center sv:shadow-sm sv:transition-colors sv:placeholder:text-muted-foreground sv:focus-visible:outline-none sv:focus-visible:ring-1 sv:focus-visible:ring-ring sv:disabled:cursor-not-allowed sv:disabled:opacity-50', props.class)"
  />
</template>
