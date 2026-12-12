<script setup lang="ts">
import { useComponentLocale } from "../../locale/context.js"
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"
import { computed } from "vue"
import { injectQuestionnaireRootContext } from "./useQuestionnaire.js"

const { messages, formatNumber } = useComponentLocale()
defineOptions({ name: "SQuestionnaireProgress" })

const props = withDefaults(defineProps<PrimitiveProps & {
  class?: HTMLAttributes["class"]
}>(), {
  as: "div",
})

const root = injectQuestionnaireRootContext()

const label = computed(() =>
  root.total.value ? messages.value.questionOf(formatNumber(root.current.value), formatNumber(root.total.value)) : undefined)
</script>

<template>
  <Primitive
    data-sv-ui
    :aria-label="messages.questionProgress"
    aria-live="polite"
    data-slot="questionnaire-progress"
    role="progressbar"
    :aria-valuemax="root.total.value || undefined"
    :aria-valuemin="root.total.value ? 1 : undefined"
    :aria-valuenow="root.total.value ? root.current.value : undefined"
    :aria-valuetext="label"
    :as="props.as"
    :as-child="props.asChild"
    :data-current="root.current.value"
    :data-first="root.first.value ? '' : undefined"
    :data-last="root.last.value ? '' : undefined"
    :data-total="root.total.value"
    :class="cn(
      'sv:text-xs sv:min-h-[1lh] sv:w-fit sv:min-w-[14ch] sv:font-medium sv:text-muted-foreground sv:tabular-nums',
      props.class,
    )"
  >
    <slot
      :current="root.current.value"
      :first="root.first.value"
      :last="root.last.value"
      :total="root.total.value"
    >
      {{ label }}
    </slot>
  </Primitive>
</template>
