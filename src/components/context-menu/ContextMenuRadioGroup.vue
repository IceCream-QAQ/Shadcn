<script setup lang="ts">
import { reactiveOmit } from "@vueuse/core"
import { useControllableState } from "../../lib/controllable.js"
import type { ContextMenuRadioGroupEmits, ContextMenuRadioGroupProps } from "reka-ui"
import {
  ContextMenuRadioGroup,
  useForwardPropsEmits,
} from "reka-ui"

defineOptions({ name: "SContextMenuRadioGroup" })

const props = defineProps<ContextMenuRadioGroupProps & { defaultValue?: ContextMenuRadioGroupProps["modelValue"] }>()
const emits = defineEmits<ContextMenuRadioGroupEmits>()

const forwarded = useForwardPropsEmits(reactiveOmit(props, "defaultValue", "modelValue"), emits)
const model = useControllableState(() => props.modelValue, () => props.defaultValue === undefined ? "" : props.defaultValue, value => emits("update:modelValue", value))
function setValue(value: NonNullable<ContextMenuRadioGroupProps["modelValue"]> | null) {
  model.value = value
}
</script>

<template>
  <ContextMenuRadioGroup
    data-sv-ui
    data-slot="context-menu-radio-group"
    v-bind="{ ...forwarded, modelValue: model, 'onUpdate:modelValue': setValue }"
  >
    <slot />
  </ContextMenuRadioGroup>
</template>
