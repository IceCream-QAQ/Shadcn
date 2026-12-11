<script setup lang="ts">
import type { SwitchRootEmits, SwitchRootProps } from "reka-ui"
import { computed, onBeforeUnmount, ref, useId, useSlots, watch, type HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { activateControlLabel } from "../../lib/control-label.js"
import { useControllableState } from "../../lib/controllable.js"
import type { DisplayAble } from "../../lib/display-able.js"
import { DisplayContent } from "../../lib/display.js"
import Label from "../label/Label.vue"
import Spinner from "../spinner/Spinner.vue"
import {
  Slot,
  SwitchRoot,
  SwitchThumb,
  useForwardExpose,
  useForwardProps,
} from "reka-ui"

defineOptions({ name: "SSwitch", inheritAttrs: false })
const props = withDefaults(defineProps<Omit<SwitchRootProps, "modelValue" | "defaultValue"> & {
  modelValue?: boolean | null
  defaultValue?: boolean
  beforeChange?: (next: boolean, current: boolean | null) => boolean | void | Promise<boolean | void>
  size?: "default" | "sm"
  label?: DisplayAble
  leftLabel?: DisplayAble | null
  class?: HTMLAttributes["class"]
}>(), {
  modelValue: undefined,
  defaultValue: undefined,
  size: "default",
  trueValue: true,
  falseValue: false,
})
const emit = defineEmits<SwitchRootEmits & { "change-error": [error: unknown, next: boolean] }>()
const slots = useSlots()
const hasLeftLabel = () => !!slots["left-label"] || (props.leftLabel != null && props.leftLabel !== "")
const hasRightLabel = () => props.label != null || !!slots.label || !!slots.default
const hasLabels = () => hasLeftLabel() || hasRightLabel()
const uid = `sv-switch-${useId()}`
const leftLabelId = `${uid}-left-label`
const labelId = `${uid}-label`
const labelIds = () => [hasLeftLabel() && leftLabelId, hasRightLabel() && labelId].filter(Boolean).join(" ") || undefined
const pending = ref(false)
const locked = computed(() => props.disabled || pending.value)
const labelClass = computed(() => locked.value ? "sv:cursor-not-allowed sv:opacity-50" : "sv:cursor-pointer")
const model = useControllableState(() => props.modelValue, () => props.defaultValue ?? props.falseValue,
  value => emit("update:modelValue", value ?? props.falseValue))
const scope = computed(() => ({ modelValue: model.value, checked: model.value === props.trueValue, pending: pending.value }))
const { forwardRef, currentElement } = useForwardExpose()

const forwarded = useForwardProps(reactiveOmit(props, "class", "size", "label", "leftLabel", "modelValue", "defaultValue", "beforeChange"))
let revision = 0
function invalidate() { revision++ }
watch([() => props.modelValue, () => props.disabled, () => props.trueValue, () => props.falseValue], invalidate, { flush: "sync" })
onBeforeUnmount(invalidate)
async function requestChange(next: boolean) {
  if (locked.value) return
  if (!props.beforeChange) { model.value = next; return }
  const attempt = ++revision
  pending.value = true
  try {
    const accepted = await props.beforeChange(next, model.value)
    if (attempt === revision && accepted !== false) model.value = next
  } catch (error) {
    if (attempt === revision) emit("change-error", error, next)
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <component
    :is="hasLabels() ? 'span' : Slot"
    v-bind="hasLabels() ? { 'data-sv-ui': '', class: 'sv:inline-flex sv:items-center sv:gap-2' } : {}"
  >
    <Label v-if="hasLeftLabel()" :id="leftLabelId" :for="id ?? uid" data-slot="switch-left-label" :class="labelClass" @click="activateControlLabel($event, currentElement, locked)">
      <slot name="left-label" v-bind="scope"><DisplayContent v-if="leftLabel != null" :value="leftLabel" /></slot>
    </Label>
    <SwitchRoot
      :ref="forwardRef"
      data-sv-ui
      v-slot="slotProps"
      data-sv-part="switch"
      data-slot="switch"
      :data-size="size"
      v-bind="{ ...$attrs, ...forwarded, 'aria-labelledby': $attrs['aria-labelledby'] || ($attrs['aria-label'] ? undefined : labelIds()),
        ...(pending ? { 'aria-busy': true, 'aria-disabled': true, 'data-pending': '' } : {}) }"
      :id="id ?? (hasLabels() ? uid : undefined)"
      :model-value="model" @update:model-value="requestChange"
      :class="cn(
        'sv:peer sv:data-[state=checked]:bg-primary sv:data-[state=unchecked]:bg-input sv:focus-visible:border-ring sv:focus-visible:ring-ring/50 sv:dark:data-[state=unchecked]:bg-input/80 sv:inline-flex sv:shrink-0 sv:items-center sv:rounded-full sv:border sv:border-transparent sv:shadow-xs sv:transition-all sv:outline-none sv:focus-visible:ring-3 sv:disabled:cursor-not-allowed sv:disabled:opacity-50',
        size === 'sm' ? 'sv:h-3.5 sv:w-6' : 'sv:h-[1.15rem] sv:w-8',
        pending && 'sv:cursor-wait sv:opacity-60', props.class,
      )"
    >
      <SwitchThumb
        data-sv-ui
        data-slot="switch-thumb"
        :class="cn('sv:bg-background sv:dark:data-[state=unchecked]:bg-foreground sv:dark:data-[state=checked]:bg-primary-foreground sv:pointer-events-none sv:block sv:rounded-[var(--sv-switch-thumb-radius,calc(infinity*1px))] sv:ring-0 sv:transition-transform sv:data-[state=checked]:translate-x-[calc(100%-2px)] sv:data-[state=unchecked]:translate-x-0', size === 'sm' ? 'sv:size-3' : 'sv:size-4')"
      >
        <slot name="thumb" v-bind="slotProps" :pending="pending">
          <Spinner v-if="pending" aria-hidden="true" class="sv:size-full sv:text-foreground sv:motion-reduce:animate-none" />
        </slot>
      </SwitchThumb>
    </SwitchRoot>
    <Label v-if="hasRightLabel()" :id="labelId" :for="id ?? uid" data-slot="switch-label" :class="labelClass" @click="activateControlLabel($event, currentElement, locked)">
      <slot name="label" v-bind="scope"><slot v-bind="scope"><DisplayContent :value="label" /></slot></slot>
    </Label>
  </component>
</template>
