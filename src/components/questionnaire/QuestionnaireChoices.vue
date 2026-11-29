<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"
import { injectQuestionnaireItemContext } from "./useQuestionnaire.js"

defineOptions({ name: "SQuestionnaireChoices" })

const props = withDefaults(defineProps<PrimitiveProps & {
  class?: HTMLAttributes["class"]
}>(), {
  as: "div",
})

const item = injectQuestionnaireItemContext()
</script>

<template>
  <Primitive
    data-sv-ui
    data-slot="questionnaire-choices"
    :as="props.as"
    :as-child="props.asChild"
    :data-shortcuts="item.shortcuts.value ?? undefined"
    :class="cn('sv:gap-3 sv:group/questionnaire-choices sv:grid sv:min-w-0', props.class)"
  >
    <slot :shortcuts="item.shortcuts.value" />
  </Primitive>
</template>
