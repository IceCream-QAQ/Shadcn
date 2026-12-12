<script setup lang="ts">
import { useComponentLocale } from "../../locale/context.js"
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import type { ButtonVariants } from "../button/index.js"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"
import { computed } from "vue"
import { buttonVariants } from "../button/index.js"
import { injectQuestionnaireRootContext } from "./useQuestionnaire.js"

const { messages } = useComponentLocale()
defineOptions({ name: "SQuestionnaireNext" })

const props = withDefaults(defineProps<PrimitiveProps & {
  class?: HTMLAttributes["class"]
  disabled?: boolean
  size?: ButtonVariants["size"]
  variant?: ButtonVariants["variant"]
}>(), {
  as: "button",
  disabled: false,
  size: "default",
  variant: "default",
})

const emits = defineEmits<{
  click: [event: MouseEvent]
}>()

const root = injectQuestionnaireRootContext()

const visible = computed(() => root.total.value > 1 && !root.last.value)
const shortcut = computed(() => (visible.value && !props.disabled ? "Enter" : null))

function handleClick(event: MouseEvent) {
  emits("click", event)

  // `disabled` does not block clicks once `as` or `as-child` renders something
  // other than a button.
  if (props.disabled) {
    event.preventDefault()
    return
  }

  if (!event.defaultPrevented) {
    root.goNext()
  }
}
</script>

<template>
  <Primitive
    data-sv-ui
    data-slot="questionnaire-next"
    type="button"
    :aria-hidden="!visible || undefined"
    :aria-disabled="props.disabled || undefined"
    :aria-keyshortcuts="shortcut ?? undefined"
    :as="props.as"
    :as-child="props.asChild"
    :data-disabled="props.disabled ? '' : undefined"
    :data-hidden="visible ? undefined : ''"
    :data-shortcut="shortcut ?? undefined"
    :data-size="props.size"
    :data-status="root.activeItemStatus.value ?? undefined"
    :data-variant="props.variant"
    :data-visible="visible ? '' : undefined"
    :disabled="props.disabled"
    :hidden="!visible"
    :inert="!visible"
    :tabindex="visible ? undefined : -1"
    :class="cn(
      buttonVariants({ size: props.size, variant: props.variant }),
      'sv:col-start-3 sv:row-start-1 sv:min-h-11 sv:justify-self-end sv:sm:min-h-0',
      props.class,
    )"
    @click="handleClick"
  >
    <slot>{{ messages.nextQuestion }}</slot>
  </Primitive>
</template>
