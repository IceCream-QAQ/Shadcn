<script setup lang="ts">
import type { AcceptableValue } from "reka-ui"
import { useAttrs, type HTMLAttributes } from "vue"
import { ChevronDownIcon } from "@lucide/vue"
import { useNativeModel } from "../../lib/controllable.js"
import { optionKey, type TextEntry as SelectEntry } from "../select/options.js"
import { cn } from "../../lib/cn.js"

defineOptions({
  name: "SNativeSelect",
  inheritAttrs: false,
})

type Value = AcceptableValue | AcceptableValue[]
const props = defineProps<{ modelValue?: Value; defaultValue?: Value; multiple?: boolean; options?: readonly SelectEntry[]; class?: HTMLAttributes["class"] }>()
const attrs = useAttrs()
const isListbox = () => props.multiple || Number(attrs.size) > 1

const emit = defineEmits<{
  "update:modelValue": [value: Value]
}>()

const modelValue = useNativeModel<Value>(() => props.modelValue, () => props.defaultValue === undefined ? (props.multiple ? [] : "") : props.defaultValue, value => emit("update:modelValue", value))
</script>

<template>
  <div
    data-sv-ui
    class="sv:group/native-select sv:relative sv:w-fit sv:has-[select:disabled]:opacity-50"
    data-slot="native-select-wrapper"
  >
    <select
      data-sv-ui
      v-bind="$attrs"
      :multiple="multiple"
      v-model="modelValue"
      data-sv-part="native-select"
      data-slot="native-select"
      :data-listbox="isListbox() ? '' : undefined"
      :class="cn(
        'sv:border-input sv:placeholder:text-muted-foreground sv:selection:bg-primary sv:selection:text-primary-foreground sv:dark:bg-input/30 sv:dark:hover:bg-input/50 sv:w-full sv:min-w-0 sv:appearance-none sv:rounded-md sv:border sv:bg-transparent sv:px-3 sv:py-2 sv:text-sm sv:shadow-xs sv:transition-[color,box-shadow] sv:outline-none sv:disabled:pointer-events-none sv:disabled:cursor-not-allowed',
        isListbox()
          ? 'sv:[&_option:checked]:bg-primary sv:[&_option:checked]:text-primary-foreground'
          : 'sv:h-9 sv:pr-9',
        'sv:[&_option]:bg-popover sv:[&_option]:text-popover-foreground sv:[&_optgroup]:bg-popover sv:[&_optgroup]:text-popover-foreground',
        'sv:focus-visible:border-ring sv:focus-visible:ring-ring/50 sv:focus-visible:ring-3',
        'sv:aria-invalid:ring-destructive/20 sv:dark:aria-invalid:ring-destructive/40 sv:aria-invalid:border-destructive',
        props.class,
      )"
    >
      <slot>
        <template v-for="(entry, index) in options" :key="optionKey(entry, index)">
          <optgroup v-if="'options' in entry" :label="entry.label" :disabled="entry.disabled">
            <option v-for="(option, i) in entry.options" :key="optionKey(option, i)" :value="option.value" :disabled="option.disabled">{{ option.label }}</option>
          </optgroup>
          <option v-else :value="entry.value" :disabled="entry.disabled">{{ entry.label }}</option>
        </template>
      </slot>
    </select>
    <ChevronDownIcon
      v-if="!isListbox()"
      data-sv-ui
      class="sv:text-muted-foreground sv:pointer-events-none sv:absolute sv:top-1/2 sv:right-3.5 sv:size-4 sv:-translate-y-1/2 sv:opacity-50 sv:select-none"
      aria-hidden="true"
      data-slot="native-select-icon"
    />
  </div>
</template>
