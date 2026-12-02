<script setup lang="ts">
import type { CheckboxRootEmits, CheckboxRootProps } from "reka-ui"
import { useId, useSlots, type HTMLAttributes } from "vue"
import { Check, Minus } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { activateControlLabel } from "../../lib/control-label.js"
import { useControllableState } from "../../lib/controllable.js"
import type { DisplayAble } from "../../lib/display-able.js"
import { DisplayContent } from "../../lib/display.js"
import Label from "../label/Label.vue"
import { CheckboxIndicator, CheckboxRoot, Primitive, Slot, useForwardExpose, useForwardProps } from "reka-ui"

defineOptions({ name: "SCheckbox", inheritAttrs: false })

type State = boolean | "indeterminate"
const props = withDefaults(defineProps<Omit<CheckboxRootProps, "modelValue" | "defaultValue"> & {
  modelValue?: State | null
  defaultValue?: State
  label?: DisplayAble | null
  class?: HTMLAttributes["class"]
}>(), { modelValue: undefined, defaultValue: undefined, falseValue: false })
const emit = defineEmits<CheckboxRootEmits>()
const slots = useSlots()
const hasLabel = () => props.label != null || !!slots.label || !!slots.default
const uid = `sv-checkbox-${useId()}`
const labelId = `${uid}-label`
const model = useControllableState(() => props.modelValue, () => props.defaultValue ?? props.falseValue,
  value => emit("update:modelValue", value ?? props.falseValue))
const { forwardRef, currentElement } = useForwardExpose()
const forwarded = useForwardProps(reactiveOmit(props, "class", "label", "modelValue", "defaultValue", "asChild"))

function slotScope(state: State) {
  return { checked: state === true, modelValue: model.value, state }
}
</script>

<template>
  <component
    :is="hasLabel() ? 'span' : Slot"
    v-bind="hasLabel() ? { 'data-sv-ui': '', class: 'sv:inline-flex sv:items-center sv:gap-2' } : {}"
  >
    <!-- Reka applies the control attributes to the first child, leaving the label beside the button. -->
    <CheckboxRoot
      :ref="forwardRef"
      v-model="model"
      v-bind="{ ...$attrs, ...forwarded, 'aria-labelledby': $attrs['aria-labelledby'] || (hasLabel() && !$attrs['aria-label'] ? labelId : undefined) }"
      :id="id ?? (hasLabel() ? uid : undefined)"
      as-child
      v-slot="{ state }"
    >
      <Primitive
        :as="as ?? 'button'" :as-child="asChild"
        data-sv-ui data-sv-part="checkbox" data-slot="checkbox"
        :class="cn('sv:peer sv:border-input sv:data-[state=checked]:bg-primary sv:data-[state=checked]:text-primary-foreground sv:data-[state=checked]:border-primary sv:focus-visible:border-ring sv:focus-visible:ring-ring/50 sv:aria-invalid:ring-destructive/20 sv:dark:aria-invalid:ring-destructive/40 sv:aria-invalid:border-destructive sv:size-4 sv:shrink-0 sv:rounded-[4px] sv:border sv:shadow-xs sv:transition-shadow sv:outline-none sv:focus-visible:ring-3 sv:disabled:cursor-not-allowed sv:disabled:opacity-50', props.class)"
      >
        <CheckboxIndicator data-sv-ui data-slot="checkbox-indicator" class="sv:grid sv:place-content-center sv:text-current sv:transition-none">
          <slot name="indicator" v-bind="slotScope(state)"><component :is="state === 'indeterminate' ? Minus : Check" data-sv-ui class="sv:size-3.5" /></slot>
        </CheckboxIndicator>
      </Primitive>
      <Label v-if="hasLabel()" :id="labelId" :for="id ?? uid" data-slot="checkbox-label"
        class="sv:cursor-pointer sv:peer-aria-disabled:cursor-not-allowed sv:peer-aria-disabled:opacity-50"
        @click="activateControlLabel($event, currentElement, disabled)">
        <slot name="label" v-bind="slotScope(state)">
          <slot v-bind="slotScope(state)"><DisplayContent v-if="label != null" :value="label" /></slot>
        </slot>
      </Label>
    </CheckboxRoot>
  </component>
</template>
