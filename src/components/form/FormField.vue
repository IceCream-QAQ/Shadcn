<script setup lang="ts">
import { dequal } from "dequal"
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import { nextTick, type Component } from "vue"
import { Field, type FieldSlotProps, type RuleExpression } from "vee-validate"
import { useForwardExpose } from "reka-ui"
import { ContentOutlet, useHasContent, type RenderContent } from "../../lib/render-content.js"
import FieldLayout from "../field/Field.vue"
import type { FieldControlAttributes } from "../field/types.js"
import Input from "../input/Input.vue"

defineOptions({ name: "SFormField", inheritAttrs: false })
type Scope = FieldSlotProps<any>
type ControlScope = Scope & {
  controlProps: FieldControlAttributes
  field: Scope["field"] & FieldControlAttributes
  componentField: Scope["componentField"] & FieldControlAttributes
}
const props = defineProps<{
  locale?: LocaleValue
  name: string
  as?: string | Component
  modelValue?: any
  defaultValue?: any
  rules?: RuleExpression<any>
  controlId?: string
  label?: RenderContent<Scope>
  description?: RenderContent<Scope>
  error?: RenderContent<Scope & { message: string }>
}>()
useComponentLocale(() => props.locale)
const emit = defineEmits<{ "update:modelValue": [value: any] }>()
const slots = defineSlots<{
  default?(scope: Scope): any
  control?(scope: ControlScope): any
  label?(scope: Scope): any
  description?(scope: Scope): any
  error?(scope: Scope & { message: string }): any
}>()
const has = useHasContent(props)
const hasLayout = () => !!(props.controlId || slots.control || has("label", "description", "error"))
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
    :as="hasLayout() ? undefined : as" :name="name" :rules="rules" @update:model-value="edited">
    <template v-if="hasLayout() || slots.default" #default="scope">
      <FieldLayout v-if="hasLayout()" :control-id="controlId ?? (typeof $attrs.id === 'string' ? $attrs.id : undefined)" :errors="scope.errors"
        :required="$attrs.required === undefined ? undefined : $attrs.required === true || $attrs.required === ''">
        <template v-if="has('label')" #label>
          <slot name="label" v-bind="scope"><ContentOutlet :content="label" :scope="scope" /></slot>
        </template>
        <template v-if="$slots.control" #control="{ controlProps }">
          <slot name="control" v-bind="scope" :control-props="controlProps"
            :field="{ ...scope.field, ...controlProps }" :component-field="{ ...scope.componentField, ...controlProps }" />
        </template>
        <template v-else #default>
          <component v-if="as" :is="as" v-bind="{ ...$attrs, ...(typeof as === 'string' ? scope.field : scope.componentField) }">
            <slot v-if="slots.default" v-bind="scope" />
          </component>
          <slot v-else v-bind="scope">
            <input v-if="$attrs.type === 'checkbox' || $attrs.type === 'radio' || $attrs.type === 'file'" v-bind="{ ...$attrs, ...scope.field }">
            <Input v-else v-bind="{ ...$attrs, ...scope.componentField }" />
          </slot>
        </template>
        <template v-if="has('description')" #description>
          <slot name="description" v-bind="scope"><ContentOutlet :content="description" :scope="scope" /></slot>
        </template>
        <template v-if="scope.errorMessage && has('error')" #error>
          <slot name="error" v-bind="scope" :message="scope.errorMessage"><ContentOutlet :content="error" :scope="{ ...scope, message: scope.errorMessage }" /></slot>
        </template>
      </FieldLayout>
      <slot v-else v-bind="scope" />
    </template>
  </Field>
</template>
