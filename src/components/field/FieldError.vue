<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SFieldError" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
  errors?: readonly string[]
}>()

</script>

<template>
  <div
    data-sv-ui
    v-if="$slots.default || errors?.length"
    role="alert"
    data-slot="field-error"
    :class="cn('sv:text-destructive sv:text-sm sv:font-normal', props.class)"
  >
    <slot v-if="$slots.default" />

    <template v-else-if="errors?.length === 1">
      {{ errors[0] }}
    </template>

    <ul data-sv-ui v-else class="sv:ml-4 sv:flex sv:list-disc sv:flex-col sv:gap-1">
      <li v-for="error in errors" :key="error">
        {{ error }}
      </li>
    </ul>
  </div>
</template>
