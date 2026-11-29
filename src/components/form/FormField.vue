<script setup lang="ts">
import { dequal } from "dequal"
import { nextTick } from "vue"
import { Field, type FieldSlotProps, type RuleExpression } from "vee-validate"
import { useForwardExpose } from "reka-ui"

defineOptions({ name: "SFormField", inheritAttrs: false })
const props = defineProps<{
  name: string
  modelValue?: any
  defaultValue?: any
  rules?: RuleExpression<any>
}>()
const emit = defineEmits<{ "update:modelValue": [value: any] }>()
defineSlots<{ default?(scope: FieldSlotProps): any }>()
const { forwardRef, currentRef } = useForwardExpose()
// Let the form supply initialValues when this field has no local initial value.
const initial = props.defaultValue
function edited(value: any) {
  if (props.modelValue !== undefined && dequal(value, props.modelValue)) return
  emit("update:modelValue", value)
  if (props.modelValue === undefined) return
  nextTick(() => {
    const field = currentRef.value as Pick<InstanceType<typeof Field>, "value" | "setValue"> | null
    if (field && props.modelValue !== undefined && !dequal(field.value, props.modelValue)) field.setValue(props.modelValue)
  })
}
</script>

<template>
  <Field :ref="forwardRef" v-bind="{ ...$attrs, ...(modelValue !== undefined || initial !== undefined ? { modelValue: modelValue === undefined ? initial : modelValue } : {}) }"
    :name="name" :rules="rules" @update:model-value="edited">
    <template v-if="$slots.default" #default="scope"><slot v-bind="scope" /></template>
  </Field>
</template>
