<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Input } from "../input/index.js"

defineOptions({ name: "SInputGroupInput" })

const props = defineProps<{
  modelValue?: string | number
  defaultValue?: string | number
  class?: HTMLAttributes["class"]
}>()
const emit = defineEmits<{ "update:modelValue": [value: string | number] }>()
</script>

<template>
  <Input
    data-sv-ui
    data-slot="input-group-control"
    :model-value="modelValue"
    :default-value="defaultValue"
    @update:model-value="value => emit('update:modelValue', value)"
    :class="cn(
      'sv:flex-1 sv:rounded-none sv:border-0 sv:bg-transparent sv:shadow-none sv:focus-visible:ring-0 sv:dark:bg-transparent',
      props.class,
    )"
  />
</template>
