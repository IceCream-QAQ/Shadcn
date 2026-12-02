<script setup lang="ts" generic="T extends string | number = string | number">
import { CheckboxGroupRoot, useForwardProps, type CheckboxGroupRootProps, type CheckboxGroupRootEmits } from "reka-ui"
import { reactiveOmit } from "@vueuse/core"
import { provide, type HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import type { CollectionItem } from "../../lib/collection.js"
import { useControllableState } from "../../lib/controllable.js"
import type { DisplayAble } from "../../lib/display-able.js"
import { ContentOutlet, type RenderContent } from "../../lib/render-content.js"
import Checkbox from "../checkbox/Checkbox.vue"
import CheckboxButton from "./CheckboxButton.vue"
import { choiceGroupClass, choiceGroupKey } from "../toggle-group/segments.js"

defineOptions({ name: "SCheckboxGroup" })
const props = withDefaults(defineProps<CheckboxGroupRootProps<T> & {
  type?: "checkbox" | "button"
  options?: readonly CollectionItem<T, DisplayAble>[]
  renderLabel?: RenderContent<{ item: CollectionItem<T, DisplayAble> }>
  class?: HTMLAttributes["class"]
}>(), { rovingFocus: false })
const emit = defineEmits<CheckboxGroupRootEmits<T>>()
const model = useControllableState(() => props.modelValue, () => props.defaultValue ?? [], value => emit("update:modelValue", value))
provide(choiceGroupKey, props)
const forwarded = useForwardProps(reactiveOmit(props, "type", "options", "renderLabel", "class", "modelValue", "defaultValue"))
</script>

<template>
  <!-- @vue-generic {T} -->
  <CheckboxGroupRoot v-bind="forwarded" v-model="model" role="group" data-sv-ui data-slot="checkbox-group"
    data-spacing="0" data-variant="outline" :data-orientation="orientation"
    :style="!rovingFocus && dir ? { direction: dir } : undefined" :class="cn(choiceGroupClass, props.class)">
    <slot :model-value="model">
      <component :is="type === 'button' ? CheckboxButton : Checkbox" v-for="item in options" :key="item.value"
        :value="item.value" :label="item.label" :disabled="item.disabled">
        <template v-if="$slots.label || renderLabel" #label><slot name="label" :item="item"><ContentOutlet :content="renderLabel ?? item.label" :scope="{ item }" /></slot></template>
      </component>
    </slot>
  </CheckboxGroupRoot>
</template>
