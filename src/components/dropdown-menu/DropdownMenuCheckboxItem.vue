<script setup lang="ts">
import { useControllableState } from "../../lib/controllable.js"
import type { DropdownMenuCheckboxItemEmits, DropdownMenuCheckboxItemProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { Check } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import {
  DropdownMenuCheckboxItem,
  DropdownMenuItemIndicator,
  useForwardPropsEmits,
} from "reka-ui"

defineOptions({ name: "SDropdownMenuCheckboxItem" })

const props = withDefaults(defineProps<DropdownMenuCheckboxItemProps & { class?: HTMLAttributes["class"]; defaultValue?: DropdownMenuCheckboxItemProps["modelValue"] }>(), { modelValue: undefined })
const emits = defineEmits<DropdownMenuCheckboxItemEmits>()

const delegatedProps = reactiveOmit(props, "class", "defaultValue", "modelValue")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
const model = useControllableState(() => props.modelValue, () => props.defaultValue ?? false, value => emits("update:modelValue", value === true))
function setValue(value: boolean) { model.value = value }
</script>

<template>
  <DropdownMenuCheckboxItem
    data-sv-ui
    data-slot="dropdown-menu-checkbox-item"
    v-bind="{ ...forwarded, modelValue: model, 'onUpdate:modelValue': setValue }"
    :class=" cn(
      `sv:focus:bg-accent sv:focus:text-accent-foreground sv:relative sv:flex sv:cursor-default sv:items-center sv:gap-2 sv:rounded-sm sv:py-1.5 sv:pr-2 sv:pl-8 sv:text-sm sv:outline-hidden sv:select-none sv:data-[disabled]:pointer-events-none sv:data-[disabled]:opacity-50 sv:[&_svg]:pointer-events-none sv:[&_svg]:shrink-0 sv:[&_svg:not([class*='size-'])]:size-4`,
      props.class,
    )"
  >
    <span data-sv-ui class="sv:pointer-events-none sv:absolute sv:left-2 sv:flex sv:size-3.5 sv:items-center sv:justify-center">
      <DropdownMenuItemIndicator>
        <slot name="indicator-icon">
          <Check data-sv-ui class="sv:size-4" />
        </slot>
      </DropdownMenuItemIndicator>
    </span>
    <slot />
  </DropdownMenuCheckboxItem>
</template>
