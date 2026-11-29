<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SQuestionnaireChoiceDescription" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <span
    data-sv-ui
    data-slot="questionnaire-choice-description"
    :class="cn('sv:text-muted-foreground', props.class)"
  >
    <slot />
  </span>
</template>
