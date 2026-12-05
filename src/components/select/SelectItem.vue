<script setup lang="ts">
import type { SelectItemProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { Check } from "@lucide/vue"
import { reactiveOmit, useMutationObserver } from "@vueuse/core"
import { computed, nextTick, onBeforeUnmount, shallowRef, useTemplateRef, watch } from "vue"
import { cn } from "../../lib/cn.js"
import { OptionValue } from "./values.js"
import SelectItemText from "./SelectItemText.vue"
import {
  SelectItem,
  SelectItemIndicator,
  injectSelectRootContext,
  useForwardProps,
} from "reka-ui"

defineOptions({ name: "SSelectItem" })

const props = defineProps<SelectItemProps<any> & { class?: HTMLAttributes["class"] }>()

const delegatedProps = reactiveOmit(props, "class", "value", "textValue")
const control = useTemplateRef<{ $el: HTMLElement }>("control")
const root = injectSelectRootContext()
const label = useTemplateRef<{ $el: HTMLElement }>("label")
const observedText = shallowRef<string>()
useMutationObserver(() => props.textValue == null ? label.value?.$el : undefined, () => {
  observedText.value = label.value?.$el.textContent?.trim()
}, { characterData: true, childList: true, subtree: true })

// Reka indexes the value and keyboard-search text on mount. Re-register a changed option
// without moving keyboard focus away from it when a late label replaces its loading text.
const item = computed(() => {
  const textValue = props.textValue ?? observedText.value
  return { value: new OptionValue(props.value), textValue, key: Symbol(textValue) }
})
watch(item, async () => {
  const el = control.value?.$el
  if (el && el === el.ownerDocument.activeElement) {
    await nextTick()
    if (el.ownerDocument.activeElement === el.ownerDocument.body)
      control.value?.$el.focus({ preventScroll: true })
  }
})

// If the focused option is removed while the list is open, keep keyboard
// navigation available when the next batch of options arrives.
onBeforeUnmount(() => {
  const el = control.value?.$el
  if (el && root.open.value && el === el.ownerDocument.activeElement) {
    nextTick(() => {
      if (root.open.value && el.ownerDocument.activeElement === el.ownerDocument.body)
        root.triggerElement.value?.focus({ preventScroll: true })
    })
  }
})

const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <SelectItem
    data-sv-ui
    ref="control"
    :key="item.key"
    :value="item.value"
    :text-value="item.textValue"
    data-slot="select-item"
    v-bind="forwardedProps"
    :class="
      cn(
        `sv:focus:bg-accent sv:focus:text-accent-foreground sv:[&_svg:not([class*='text-'])]:text-muted-foreground sv:relative sv:flex sv:w-full sv:cursor-default sv:items-center sv:gap-2 sv:rounded-sm sv:py-1.5 sv:pr-8 sv:pl-2 sv:text-sm sv:outline-hidden sv:select-none sv:data-[disabled]:pointer-events-none sv:data-[disabled]:opacity-50 sv:[&_svg]:pointer-events-none sv:[&_svg]:shrink-0 sv:[&_svg:not([class*='size-'])]:size-4 sv:*:[span]:last:flex sv:*:[span]:last:items-center sv:*:[span]:last:gap-2`,
        props.class,
      )
    "
  >
    <span data-sv-ui class="sv:absolute sv:right-2 sv:flex sv:size-3.5 sv:items-center sv:justify-center">
      <SelectItemIndicator>
        <slot name="indicator-icon">
          <Check data-sv-ui data-slot="select-item-indicator-icon" aria-hidden="true" class="sv:size-4" />
        </slot>
      </SelectItemIndicator>
    </span>

    <SelectItemText ref="label">
      <slot />
    </SelectItemText>
  </SelectItem>
</template>
