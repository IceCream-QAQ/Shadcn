<script setup lang="ts">
import { dequal } from "dequal"
import { inject, nextTick, watch } from "vue"
import { FormContextKey, type GenericObject } from "vee-validate"

const props = defineProps<{ model?: GenericObject; snapshot: () => GenericObject }>()
const emit = defineEmits<{ change: [values: GenericObject] }>()
const form = inject(FormContextKey)!
function synchronize() {
  if (props.model === undefined || dequal(props.model, form.values)) return
  // Retain validation, touched fields and the original reset baseline when the parent writes back.
  for (const key of Object.keys(form.values)) {
    if (!Object.hasOwn(props.model, key)) delete form.values[key]
  }
  for (const [key, value] of Object.entries(props.model)) {
    if (!dequal(form.values[key], value)) form.setFieldValue(key, value, false)
  }
}
watch(() => props.model, synchronize, { deep: true })
watch(form.values, () => {
  if (props.model !== undefined && dequal(form.values, props.model)) return
  emit("change", props.snapshot())
  if (props.model !== undefined) nextTick(synchronize)
}, { deep: true, flush: "post" })
</script>
<template></template>
