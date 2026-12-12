<script setup lang="ts" generic="Type extends 'text' | 'number' = 'text'">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import { useLocaleRoot } from "../../locale/primitive.js"
import type { PinInputRootEmits, PinInputRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { computed, nextTick } from "vue"
import { dequal } from "dequal"
import { useArrayInputModel } from "../../lib/controllable.js"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { PinInputRoot as RekaPinInputRoot, useForwardPropsEmits } from "reka-ui"

import { inputCellGroups } from "../../lib/input-cell-groups.js"
import PinInputSeparator from "./PinInputSeparator.vue"
import PinInputGroup from "./PinInputGroup.vue"
import PinInputSlot from "./PinInputSlot.vue"

defineOptions({ name: "SPinInput" })

const props = withDefaults(defineProps<PinInputRootProps<Type> & { locale?: LocaleValue; class?: HTMLAttributes["class"]; groups?: readonly number[]; length?: number }>(), {
  otp: true,
  length: 4,
})
useComponentLocale(() => props.locale)
const PinInputRoot = useLocaleRoot(RekaPinInputRoot)
const emits = defineEmits<PinInputRootEmits<Type>>()

type Digits = NonNullable<PinInputRootProps<Type>["modelValue"]>
const { value: model, update, isRestoring } = useArrayInputModel<Digits>(
  () => props.modelValue, () => props.defaultValue, value => emits("update:modelValue", value),
)
function complete(value: Digits) {
  if (isRestoring()) return
  if (props.modelValue === undefined) emits("complete", value)
  else nextTick(() => { if (dequal(props.modelValue, value)) emits("complete", value) })
}
const delegatedProps = reactiveOmit(props, "locale", "class", "groups", "length", "modelValue", "defaultValue")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
const cellCount = computed(() => Number.isSafeInteger(props.length) && props.length > 0 ? props.length : 0)

function displayChar(value: string | number | undefined) {
  if (value == null || value === "") return ""
  return props.mask ? "•" : String(value)
}
</script>

<template>
  <!-- @vue-generic {Type} -->
  <PinInputRoot
    data-sv-ui
    v-slot="scope"
    :otp="props.otp"
    data-slot="pin-input"
    v-bind="{ ...forwarded, modelValue: model, 'onUpdate:modelValue': update, onComplete: complete }"
    :class="cn('sv:flex sv:items-center sv:gap-2 sv:has-disabled:opacity-50 sv:disabled:cursor-not-allowed', props.class)"
  >
    <template v-for="(indices, groupIndex) in inputCellGroups(cellCount, groups)" :key="indices[0]">
      <PinInputSeparator v-if="groupIndex">
        <template v-if="$slots.separator" #default><slot name="separator" :index="groupIndex" /></template>
      </PinInputSeparator>
      <PinInputGroup>
        <template v-for="(index, position) in indices" :key="index">
          <div v-if="$slots.cell" data-sv-ui class="sv:relative">
            <PinInputSlot :index="index" :class="[
              'sv:text-transparent sv:placeholder:text-transparent',
              position > 0 && 'sv:first:rounded-l-none sv:first:border-l-0',
              position === indices.length - 1 && 'sv:rounded-r-md',
            ]" />
            <span data-sv-ui aria-hidden="true" class="sv:pointer-events-none sv:absolute sv:inset-0 sv:z-20 sv:grid sv:place-items-center">
              <slot name="cell" :index="index" :char="displayChar(scope.modelValue[index])" />
            </span>
          </div>
          <PinInputSlot v-else :index="index" />
        </template>
      </PinInputGroup>
    </template>
  </PinInputRoot>
</template>
