<script setup lang="ts">
import { useComponentLocale } from "../../locale/context.js"
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"
import { computed, onBeforeUnmount, useId } from "vue"
import { injectQuestionnaireItemContext } from "./useQuestionnaire.js"

const { messages } = useComponentLocale()
defineOptions({ name: "SQuestionnaireError" })

const props = withDefaults(defineProps<PrimitiveProps & {
  class?: HTMLAttributes["class"]
  id?: string
}>(), {
  as: "p",
})

const item = injectQuestionnaireItemContext()

const errorId = props.id ?? useId()
const unregisterError = item.registerError(errorId)

const fallback = computed(() =>
  item.required.value
    ? messages.value.answerRequired
    : messages.value.answerOrSkip)

onBeforeUnmount(unregisterError)
</script>

<template>
  <Primitive
    data-sv-ui
    :id="errorId"
    data-slot="questionnaire-error"
    :as="props.as"
    :as-child="props.asChild"
    :data-invalid="item.invalid.value ? '' : undefined"
    :hidden="!item.invalid.value"
    :role="item.invalid.value ? 'alert' : undefined"
    :class="cn('sv:text-sm sv:text-destructive', props.class)"
  >
    <slot :invalid="item.invalid.value">
      {{ fallback }}
    </slot>
  </Primitive>
</template>
