<script setup lang="ts">
import { nextTick, unref, useTemplateRef, type HTMLAttributes } from "vue"
import type { OTPInputEmits, OTPInputProps, SlotProps } from "vue-input-otp"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { useControllableState } from "../../lib/controllable.js"
import { useForwardPropsEmits } from "reka-ui"
import { OTPInput } from "vue-input-otp"

import { inputCellGroups } from "../../lib/input-cell-groups.js"
import InputOTPSeparator from "./InputOTPSeparator.vue"
import InputOTPGroup from "./InputOTPGroup.vue"
import InputOTPSlot from "./InputOTPSlot.vue"

defineOptions({ name: "SInputOtp" })

const props = defineProps<OTPInputProps & { groups?: readonly number[]; modelValue?: string; mask?: boolean; class?: HTMLAttributes["class"] }>()

const emits = defineEmits<OTPInputEmits & { (e: "update:modelValue", value: string): void }>()
const model = useControllableState<string>(() => props.modelValue, () => props.defaultValue ?? "", value => emits("update:modelValue", value))
const otp = useTemplateRef<InstanceType<typeof OTPInput>>("otp")
function setValue(value: string | undefined) {
  model.value = value ?? ""
  if (props.modelValue === undefined) return
  nextTick(() => {
    const input: HTMLInputElement | undefined = unref(otp.value?.$el)
    if (input && props.modelValue !== undefined && input.value !== props.modelValue)
      input.value = props.modelValue
  })
}

function displayCell(cell: SlotProps): SlotProps {
  return props.mask && cell.char !== null ? { ...cell, char: "•" } : cell
}

const delegatedProps = reactiveOmit(props, "class", "groups", "modelValue", "mask", "type")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <OTPInput
    ref="otp"
    data-sv-ui
    v-slot="slotProps"
    v-bind="{ ...forwarded, modelValue: model, 'onUpdate:modelValue': setValue }"
    :type="props.mask ? 'password' : props.type"
    :container-class="cn('sv:flex sv:min-w-0 sv:max-w-full sv:items-center sv:gap-2 sv:has-disabled:opacity-50', props.class)"
    data-slot="input-otp"
    class="sv:disabled:cursor-not-allowed"
  >
    <template v-for="(indices, groupIndex) in inputCellGroups(slotProps.slots.length, groups)" :key="indices[0]">
      <InputOTPSeparator v-if="groupIndex">
        <template v-if="$slots.separator" #default><slot name="separator" :index="groupIndex" /></template>
      </InputOTPSeparator>
      <InputOTPGroup>
        <InputOTPSlot v-for="index in indices" :key="index" :index="index" :cell="displayCell(slotProps.slots[index])">
          <template v-if="$slots.cell" #default="cell"><slot name="cell" v-bind="cell" /></template>
        </InputOTPSlot>
      </InputOTPGroup>
    </template>
  </OTPInput>
</template>
