<script setup lang="ts">
import { dequal } from "dequal"
import { nextTick } from "vue"
import { Field, type FieldSlotProps, type RuleExpression } from "vee-validate"
import { useForwardExpose } from "reka-ui"
import { ContentOutlet, useHasContent, type RenderContent } from "../../lib/render-content.js"
import FieldLayout from "../field/Field.vue"
import Input from "../input/Input.vue"

defineOptions({ name: "SFormField", inheritAttrs: false })
const props = defineProps<{
  name: string
  modelValue?: any
  defaultValue?: any
  rules?: RuleExpression<any>
  controlId?: string
  label?: RenderContent<FieldSlotProps>
  description?: RenderContent<FieldSlotProps>
  error?: RenderContent<FieldSlotProps & { message: string }>
}>()
const emit = defineEmits<{ "update:modelValue": [value: any] }>()
defineSlots<{
  default?(scope: FieldSlotProps): any
  label?(scope: FieldSlotProps): any
  description?(scope: FieldSlotProps): any
  error?(scope: FieldSlotProps & { message: string }): any
}>()
const has = useHasContent(props)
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
    <template v-if="$slots.default || has('label', 'description', 'error')" #default="scope">
      <FieldLayout v-if="has('label', 'description', 'error')" :control-id="controlId">
        <template v-if="has('label')" #label>
          <slot name="label" v-bind="scope"><ContentOutlet :content="label" :scope="scope" /></slot>
        </template>
        <slot v-bind="scope"><Input v-bind="scope.componentField" /></slot>
        <template v-if="has('description')" #description>
          <slot name="description" v-bind="scope"><ContentOutlet :content="description" :scope="scope" /></slot>
        </template>
        <template v-if="scope.errorMessage" #error>
          <slot name="error" v-bind="scope" :message="scope.errorMessage">
            <ContentOutlet :content="error ?? scope.errorMessage" :scope="{ ...scope, message: scope.errorMessage }" />
          </slot>
        </template>
      </FieldLayout>
      <slot v-else v-bind="scope" />
    </template>
  </Field>
</template>
