<script lang="ts" setup>
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { useFormField } from "./useFormField.js"

defineOptions({ name: "SFormDescription" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()

const { formDescriptionId } = useFormField()
</script>

<template>
  <p
    data-sv-ui
    :id="formDescriptionId"
    data-slot="form-description"
    :class="cn('sv:text-muted-foreground sv:text-sm', props.class)"
  >
    <slot />
  </p>
</template>
