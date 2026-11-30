<script setup lang="ts">
import { VisuallyHidden } from "reka-ui"
import { computed, useTemplateRef, watch } from "vue"
import { OptionValue } from "../select/values.js"

const props = defineProps<{ name: string; value: any; multiple?: boolean; required?: boolean; disabled?: boolean }>()
const fields = computed(() => {
  function field(name: string, value: any) {
    return { name, value: new OptionValue(value).toString() }
  }
  function expand(name: string, value: any) {
    if (value != null && typeof value === "object" && !Array.isArray(value))
      return Object.entries(value).map(([key, part]) => field(`${name}[${key}]`, part))
    return [field(name, value)]
  }
  if (props.multiple && Array.isArray(props.value)) {
    if (!props.value.length && props.required) return [field(props.name, "")]
    return props.value.flatMap((value, index) => expand(`${props.name}[${index}]`, value))
  }
  return expand(props.name, props.value)
})
const elements = useTemplateRef<HTMLInputElement[]>("inputs")
watch(() => props.value, () => {
  const input = elements.value?.[0]
  if (!input?.form) return
  input.dispatchEvent(new Event("input", { bubbles: true }))
  input.dispatchEvent(new Event("change", { bubbles: true }))
}, { flush: "post" })
</script>

<template>
  <VisuallyHidden v-for="field in fields" :key="field.name" as-child feature="fully-hidden">
    <input data-sv-ui ref="inputs" :name="field.name" :value="field.value" :required="required" :disabled="disabled">
  </VisuallyHidden>
</template>
