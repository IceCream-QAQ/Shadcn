<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import type { OTPInputEmits, OTPInputProps } from "vue-input-otp"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { useControllableState } from "../../lib/controllable.js"
import { useForwardPropsEmits } from "reka-ui"
import { OTPInput } from "vue-input-otp"

defineOptions({ name: "SInputOtp" })

const props = defineProps<OTPInputProps & { modelValue?: string; class?: HTMLAttributes["class"] }>()

const emits = defineEmits<OTPInputEmits & { (e: "update:modelValue", value: string): void }>()
const model = useControllableState<string>(() => props.modelValue, () => props.defaultValue ?? "", value => emits("update:modelValue", value))
function setValue(value: string | undefined) { model.value = value ?? "" }

const delegatedProps = reactiveOmit(props, "class", "modelValue")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <OTPInput
    data-sv-ui
    v-slot="slotProps"
    v-bind="{ ...forwarded, modelValue: model, 'onUpdate:modelValue': setValue }"
    :container-class="cn('sv:flex sv:items-center sv:gap-2 sv:has-disabled:opacity-50', props.class)"
    data-slot="input-otp"
    class="sv:disabled:cursor-not-allowed"
  >
    <slot v-bind="slotProps" />
  </OTPInput>
</template>
