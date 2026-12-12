<script setup lang="ts">
import { useComponentLocale, type LocaleValue } from "../../locale/context.js"
import { useLocaleRoot } from "../../locale/primitive.js"
import type { TagsInputRootEmits, TagsInputRootProps } from "reka-ui"
import type { HTMLAttributes, InputHTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "../../lib/cn.js"
import { TagsInputRoot as RekaTagsInputRoot, useForwardPropsEmits } from "reka-ui"
import TagsInputInput from "./TagsInputInput.vue"
import TagsInputItem from "./TagsInputItem.vue"
import TagsInputItemDelete from "./TagsInputItemDelete.vue"
import TagsInputItemText from "./TagsInputItemText.vue"
import { useArrayInputModel } from "../../lib/controllable.js"
import { inputAttributes } from "../../lib/input-attributes.js"

defineOptions({ name: "STagsInput", inheritAttrs: false })
type Tag = NonNullable<TagsInputRootProps["modelValue"]>[number]

const props = defineProps<TagsInputRootProps & { locale?: LocaleValue; class?: HTMLAttributes["class"]; inputProps?: InputHTMLAttributes; removeLabel?: string | ((scope: { value: Tag; index: number }) => string) }>()
const { messages } = useComponentLocale(() => props.locale)
const TagsInputRoot = useLocaleRoot(RekaTagsInputRoot)
const emits = defineEmits<TagsInputRootEmits>()

const { value: model, update } = useArrayInputModel(
  () => props.modelValue, () => props.defaultValue, value => emits("update:modelValue", value),
)
function deleteLabel(value: Tag, index: number) {
  if (typeof props.removeLabel === "function") return props.removeLabel({ value, index })
  return props.removeLabel ?? (typeof value === "string" || props.displayValue ? messages.value.removeNamed(String(props.displayValue?.(value) ?? value)) : undefined)
}

const delegatedProps = reactiveOmit(props, "locale", "class", "inputProps", "removeLabel", "modelValue", "defaultValue")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <TagsInputRoot
    data-sv-ui
    v-slot="slotProps" v-bind="{ ...forwarded, ...inputAttributes($attrs, 'group'), modelValue: model, 'onUpdate:modelValue': update }" :class="cn(
      'sv:flex sv:flex-wrap sv:gap-2 sv:items-center sv:rounded-md sv:border sv:border-input sv:bg-background sv:px-2 sv:py-1 sv:text-sm sv:shadow-xs sv:transition-[color,box-shadow] sv:outline-none',
      'sv:focus-within:border-ring sv:focus-within:ring-ring/50 sv:focus-within:ring-3',
      'sv:aria-invalid:ring-destructive/20 sv:dark:aria-invalid:ring-destructive/40 sv:aria-invalid:border-destructive',
      props.class)"
  >
    <TagsInputItem v-for="(value, index) in slotProps.modelValue" :key="index" :value="value">
      <TagsInputItemText>
        <template v-if="$slots.tag" #default><slot name="tag" :value="value" :index="index" /></template>
      </TagsInputItemText>
      <TagsInputItemDelete :aria-label="deleteLabel(value, index)">
        <template v-if="$slots.remove" #default><slot name="remove" :value="value" :index="index" /></template>
      </TagsInputItemDelete>
    </TagsInputItem>
    <TagsInputInput v-bind="inputAttributes($attrs, 'control', inputProps)" />
  </TagsInputRoot>
</template>
