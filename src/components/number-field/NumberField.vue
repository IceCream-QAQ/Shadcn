<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import { useLocaleRoot } from "../../locale/primitive.js"
import type { NumberFieldRootEmits, NumberFieldRootProps } from "reka-ui"
import { useAttrs, useId, type HTMLAttributes, type InputHTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { NumberFieldRoot as RekaNumberFieldRoot, useForwardPropsEmits } from "reka-ui"
import NumberFieldContent from "./NumberFieldContent.vue"
import NumberFieldDecrement from "./NumberFieldDecrement.vue"
import NumberFieldInput from "./NumberFieldInput.vue"
import NumberFieldIncrement from "./NumberFieldIncrement.vue"
import { inputAttributes } from "../../lib/input-attributes.js"
import { DisplayContent } from "../../lib/display.js"
import type { DisplayAble } from "../../lib/display-able.js"

defineOptions({ name: "SNumberField", inheritAttrs: false })

const props = defineProps<Omit<NumberFieldRootProps, "locale"> & { locale?: LocaleValue; class?: HTMLAttributes["class"]; inputProps?: InputHTMLAttributes; unit?: DisplayAble }>()
useComponentLocale(() => props.locale)
const NumberFieldRoot = useLocaleRoot(RekaNumberFieldRoot)
const emits = defineEmits<NumberFieldRootEmits>()

const delegatedProps = reactiveOmit(props, "locale", "class", "inputProps", "unit")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
const attrs = useAttrs()
const unitId = "sv-number-unit-" + useId()
function editorAttrs(hasUnit: boolean) {
  const bindings = inputAttributes(attrs, "control", props.inputProps)
  if (hasUnit) bindings["aria-describedby"] = [bindings["aria-describedby"], unitId].filter(Boolean).join(" ")
  return bindings
}
</script>

<template>
  <NumberFieldRoot data-sv-ui v-slot="slotProps" v-bind="{ ...forwarded, ...inputAttributes($attrs, 'group') }" :class="cn('sv:grid sv:gap-1.5', (unit != null || $slots.unit) && 'sv:grid-cols-[minmax(0,1fr)_auto] sv:items-center', props.class)">
    <NumberFieldContent>
      <NumberFieldDecrement>
        <template v-if="$slots.decrement" #default><slot name="decrement" v-bind="slotProps" /></template>
      </NumberFieldDecrement>
      <NumberFieldInput v-bind="editorAttrs(unit != null || !!$slots.unit)" />
      <NumberFieldIncrement>
        <template v-if="$slots.increment" #default><slot name="increment" v-bind="slotProps" /></template>
      </NumberFieldIncrement>
    </NumberFieldContent>
    <span v-if="unit != null || $slots.unit" :id="unitId" data-sv-ui data-slot="number-field-unit" class="sv:text-sm sv:text-muted-foreground">
      <slot name="unit" v-bind="slotProps"><DisplayContent :value="unit" /></slot>
    </span>
  </NumberFieldRoot>
</template>
