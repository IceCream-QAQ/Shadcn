<script setup lang="ts">
import { reactiveOmit } from "@vueuse/core"
import { useControllableState } from "../../lib/controllable.js"
import type { DropdownMenuRadioGroupEmits, DropdownMenuRadioGroupProps } from "reka-ui"
import {
  DropdownMenuRadioGroup,
  useForwardPropsEmits,
} from "reka-ui"

defineOptions({ name: "SDropdownMenuRadioGroup" })

const props = defineProps<DropdownMenuRadioGroupProps & { defaultValue?: DropdownMenuRadioGroupProps["modelValue"] }>()
const emits = defineEmits<DropdownMenuRadioGroupEmits>()

const forwarded = useForwardPropsEmits(reactiveOmit(props, "defaultValue", "modelValue"), emits)
const model = useControllableState(() => props.modelValue, () => props.defaultValue === undefined ? "" : props.defaultValue, value => emits("update:modelValue", value))
function setValue(value: NonNullable<DropdownMenuRadioGroupProps["modelValue"]> | null) {
  model.value = value
}
</script>

<template>
  <DropdownMenuRadioGroup
    data-sv-ui
    data-slot="dropdown-menu-radio-group"
    v-bind="{ ...forwarded, modelValue: model, 'onUpdate:modelValue': setValue }"
  >
    <slot />
  </DropdownMenuRadioGroup>
</template>
