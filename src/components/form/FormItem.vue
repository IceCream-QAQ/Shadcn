<script lang="ts" setup>
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { useId } from "reka-ui"
import { provide } from "vue"
import { FORM_ITEM_INJECTION_KEY } from "./injectionKeys.js"

defineOptions({ name: "SFormItem" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()

const id = useId()
provide(FORM_ITEM_INJECTION_KEY, id)
</script>

<template>
  <div
    data-sv-ui
    data-slot="form-item"
    :class="cn('sv:grid sv:gap-2', props.class)"
  >
    <slot />
  </div>
</template>
