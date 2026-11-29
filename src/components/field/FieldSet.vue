<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"

defineOptions({ name: "SFieldSet" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <fieldset
    data-sv-ui
    data-slot="field-set"
    :class="cn(
      'sv:flex sv:flex-col sv:gap-6',
      'sv:has-[>[data-slot=checkbox-group]]:gap-3 sv:has-[>[data-slot=radio-group]]:gap-3',
      props.class,
    )"
  >
    <slot />
  </fieldset>
</template>
