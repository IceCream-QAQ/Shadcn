<script lang="ts" setup>
import type { LabelProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { Label } from "../label/index.js"
import { useFormField } from "./useFormField.js"

defineOptions({ name: "SFormLabel" })

const props = defineProps<LabelProps & { class?: HTMLAttributes["class"] }>()

const { error, formItemId } = useFormField()
</script>

<template>
  <Label
    data-sv-ui
    data-slot="form-label"
    :data-error="!!error"
    :class="cn(
      'sv:data-[error=true]:text-destructive',
      props.class,
    )"
    :for="formItemId"
  >
    <slot />
  </Label>
</template>
