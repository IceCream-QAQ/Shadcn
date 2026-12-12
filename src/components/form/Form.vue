<script setup lang="ts">
import { Form as VeeForm, type FormSlotProps, type GenericObject, type InvalidSubmissionHandler, type SubmissionHandler } from "vee-validate"
import { useForwardExpose } from "reka-ui"
import { getCurrentInstance } from "vue"
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import FormValues from "./FormValues.vue"

defineOptions({ name: "SForm", inheritAttrs: false })
const props = defineProps<{
  locale?: LocaleValue
  modelValue?: GenericObject
  defaultValue?: GenericObject
  initialValues?: GenericObject
  as?: string
  validationSchema?: object
  initialErrors?: Record<string, string>
  initialTouched?: Record<string, boolean>
  validateOnMount?: boolean
  keepValues?: boolean
  name?: string
  onSubmit?: SubmissionHandler
  onInvalidSubmit?: InvalidSubmissionHandler
}>()
const emit = defineEmits<{ "update:modelValue": [values: GenericObject] }>()
defineSlots<{ default?(scope: FormSlotProps): any }>()
useComponentLocale(() => props.locale)
const initial = props.modelValue ?? props.defaultValue ?? props.initialValues
const { forwardRef } = useForwardExpose()
const instance = getCurrentInstance()
const observesValues = () => props.modelValue !== undefined || !!instance?.vnode.props?.["onUpdate:modelValue"]
</script>

<template>
  <VeeForm :ref="forwardRef" v-bind="$attrs" :as="as" :initial-values="initial" :validation-schema="validationSchema"
    :initial-errors="initialErrors" :initial-touched="initialTouched" :validate-on-mount="validateOnMount"
    :keep-values="keepValues" :name="name" :on-submit="onSubmit" :on-invalid-submit="onInvalidSubmit" v-slot="scope">
    <FormValues v-if="observesValues()" :model="modelValue" :snapshot="scope.getValues" @change="emit('update:modelValue', $event)" />
    <slot v-bind="scope" />
  </VeeForm>
</template>
