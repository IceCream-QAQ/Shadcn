<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { ComponentPublicInstance, HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Primitive } from "reka-ui"
import { onBeforeUnmount, onMounted, ref, useId } from "vue"
import { injectQuestionnaireItemContext } from "./useQuestionnaire.js"

defineOptions({ name: "SQuestionnaireTitle" })

const props = withDefaults(defineProps<PrimitiveProps & {
  class?: HTMLAttributes["class"]
  id?: string
}>(), {
  as: "legend",
})

const item = injectQuestionnaireItemContext()

const primitiveRef = ref<ComponentPublicInstance | null>(null)
const fallbackId = props.id ?? useId()

let unregisterTitle: (() => void) | null = null

onMounted(() => {
  const element = primitiveRef.value?.$el as HTMLElement | undefined

  // A legend already names the fieldset. Anything else, for example a
  // DialogTitle rendered through `as-child`, has to name it explicitly.
  if (!element || element.tagName === "LEGEND") {
    return
  }

  if (!element.id) {
    element.id = fallbackId
  }

  unregisterTitle = item.registerTitle(element.id)
})

onBeforeUnmount(() => unregisterTitle?.())
</script>

<template>
  <Primitive
    data-sv-ui
    v-bind="props.id ? { id: props.id } : {}"
    ref="primitiveRef"
    data-slot="questionnaire-title"
    :as="props.as"
    :as-child="props.asChild"
    :class="cn('sv:text-base sv:font-semibold sv:[&:not(:has(~[data-slot=questionnaire-description]))]:mb-5 sv:text-pretty', props.class)"
  >
    <slot />
  </Primitive>
</template>
