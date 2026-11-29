<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { useNativeModel } from "../../lib/controllable.js"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SInput" })

const props = defineProps<{
  defaultValue?: string | number
  modelValue?: string | number
  class?: HTMLAttributes["class"]
}>()

const emits = defineEmits<{
  (e: "update:modelValue", payload: string | number): void
}>()

const modelValue = useNativeModel(() => props.modelValue, () => props.defaultValue ?? "", value => emits("update:modelValue", value))
</script>

<template>
  <input
    data-sv-ui
    v-model="modelValue"
    data-sv-part="input"
    data-slot="input"
    :class="cn(
      'sv:file:text-foreground sv:placeholder:text-muted-foreground sv:selection:bg-primary sv:selection:text-primary-foreground sv:dark:bg-input/30 sv:border-input sv:h-9 sv:w-full sv:min-w-0 sv:rounded-md sv:border sv:bg-transparent sv:px-3 sv:py-1 sv:text-base sv:shadow-xs sv:transition-[color,box-shadow] sv:outline-none sv:file:inline-flex sv:file:h-7 sv:file:border-0 sv:file:bg-transparent sv:file:text-sm sv:file:font-medium sv:disabled:pointer-events-none sv:disabled:cursor-not-allowed sv:disabled:opacity-50 sv:md:text-sm',
      'sv:focus-visible:border-ring sv:focus-visible:ring-ring/50 sv:focus-visible:ring-3',
      'sv:aria-invalid:ring-destructive/20 sv:dark:aria-invalid:ring-destructive/40 sv:aria-invalid:border-destructive',
      props.class,
    )"
  >
</template>
