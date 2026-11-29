<script setup lang="ts">
import { reactiveOmit } from "@vueuse/core"
import { useControllableState } from "../../lib/controllable.js"
import type { MenubarRadioGroupEmits, MenubarRadioGroupProps } from "reka-ui"
import {
  MenubarRadioGroup,
  useForwardPropsEmits,
} from "reka-ui"

defineOptions({ name: "SMenubarRadioGroup" })

const props = defineProps<MenubarRadioGroupProps & { defaultValue?: MenubarRadioGroupProps["modelValue"] }>()
const emits = defineEmits<MenubarRadioGroupEmits>()

const forwarded = useForwardPropsEmits(reactiveOmit(props, "defaultValue", "modelValue"), emits)
const model = useControllableState(() => props.modelValue, () => props.defaultValue === undefined ? "" : props.defaultValue, value => emits("update:modelValue", value))
function setValue(value: NonNullable<MenubarRadioGroupProps["modelValue"]> | null) {
  model.value = value
}
</script>

<template>
  <MenubarRadioGroup
    data-sv-ui
    data-slot="menubar-radio-group"
    v-bind="{ ...forwarded, modelValue: model, 'onUpdate:modelValue': setValue }"
  >
    <slot />
  </MenubarRadioGroup>
</template>
