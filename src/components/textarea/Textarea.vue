<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { useNativeModel } from "../../lib/controllable.js"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "STextarea" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
  defaultValue?: string | number
  modelValue?: string | number
}>()

const emits = defineEmits<{
  (e: "update:modelValue", payload: string | number): void
}>()

const modelValue = useNativeModel(() => props.modelValue, () => props.defaultValue ?? "", value => emits("update:modelValue", value))
</script>

<template>
  <textarea
    data-sv-ui
    v-model="modelValue"
    data-sv-part="textarea"
    data-slot="textarea"
    :class="cn('sv:border-input sv:placeholder:text-muted-foreground sv:focus-visible:border-ring sv:focus-visible:ring-ring/50 sv:aria-invalid:ring-destructive/20 sv:dark:aria-invalid:ring-destructive/40 sv:aria-invalid:border-destructive sv:dark:bg-input/30 sv:flex sv:field-sizing-content sv:min-h-16 sv:w-full sv:rounded-md sv:border sv:bg-transparent sv:px-3 sv:py-2 sv:text-base sv:shadow-xs sv:transition-[color,box-shadow] sv:outline-none sv:focus-visible:ring-3 sv:disabled:cursor-not-allowed sv:disabled:opacity-50 sv:md:text-sm', props.class)"
  />
</template>
