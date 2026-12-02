<script setup lang="ts">
import { CheckboxRoot, useForwardProps, type CheckboxRootProps, type CheckboxRootEmits } from "reka-ui"
import { reactiveOmit } from "@vueuse/core"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { useControllableState } from "../../lib/controllable.js"
import { DisplayContent } from "../../lib/display.js"
import type { DisplayAble } from "../../lib/display-able.js"
import { useChoiceButtonStyle } from "../toggle-group/segments.js"

defineOptions({ name: "SCheckboxButton" })
type State = boolean | "indeterminate"
const props = withDefaults(defineProps<Omit<CheckboxRootProps, "modelValue" | "defaultValue"> & {
  modelValue?: State | null; defaultValue?: State; label?: DisplayAble; class?: HTMLAttributes["class"]
}>(), { modelValue: undefined, defaultValue: undefined, trueValue: true, falseValue: false })
const emit = defineEmits<CheckboxRootEmits>()
const model = useControllableState(() => props.modelValue, () => props.defaultValue ?? props.falseValue,
  value => emit("update:modelValue", value ?? props.falseValue))
const forwarded = useForwardProps(reactiveOmit(props, "class", "label", "modelValue", "defaultValue"))
const { classes, spacing } = useChoiceButtonStyle()
</script>

<template>
  <CheckboxRoot v-slot="{ state }" v-bind="forwarded" v-model="model" data-sv-ui data-slot="checkbox-button"
    data-sv-part="toggle-group-item" data-variant="outline" :data-spacing="spacing" :class="cn(classes, 'sv:aria-disabled:opacity-50', props.class)">
    <slot name="label" :value="value" :state="state" :checked="state === true">
      <slot :value="value" :state="state" :checked="state === true"><DisplayContent :value="label" /></slot>
    </slot>
  </CheckboxRoot>
</template>
