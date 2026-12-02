<script setup lang="ts">
import type { ProgressRootProps } from "reka-ui"
import { computed, type HTMLAttributes, type VNode } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  ProgressIndicator,
  ProgressRoot,
  Primitive,
  Slot,
} from "reka-ui"

defineOptions({ name: "SProgress" })

const props = withDefaults(
  defineProps<ProgressRootProps & { class?: HTMLAttributes["class"] }>(),
  {
    modelValue: 0,
  },
)

defineSlots<{ default?(scope: { modelValue: number | null | undefined; max: number; percentage: number }): VNode[] }>()
const delegatedProps = reactiveOmit(props, "as", "asChild", "class")
const maximum = computed(() => typeof props.max === "number" && props.max > 0 ? props.max : 100)
function percentage(value: number | null | undefined) {
  return value === maximum.value ? 100 : (value ?? 0) / maximum.value * 100
}
</script>

<template>
  <ProgressRoot
    as-child
    v-slot="{ modelValue }"
    data-sv-ui
    data-slot="progress"
    v-bind="delegatedProps"
    :class="
      cn(
        'sv:bg-primary/20 sv:relative sv:block sv:h-2 sv:w-full sv:overflow-hidden sv:rounded-full',
        props.class,
      )
    "
  >
    <Slot v-if="asChild && $slots.default"
      :style="{ '--sv-progress-fill': percentage(modelValue) + '%', backgroundImage: 'linear-gradient(to right, var(--sv-primary) var(--sv-progress-fill), transparent var(--sv-progress-fill))' }">
      <slot :model-value="modelValue" :max="maximum" :percentage="percentage(modelValue)">
        <Primitive :as="as ?? 'div'" />
      </slot>
    </Slot>
    <Primitive v-else :as="as ?? 'div'">
      <ProgressIndicator
        data-sv-ui
        data-slot="progress-indicator"
        class="sv:bg-primary sv:h-full sv:w-full sv:flex-1 sv:transition-all"
        :style="{ transform: `translateX(${percentage(modelValue) - 100}%)` }"
      />
    </Primitive>
  </ProgressRoot>
</template>
