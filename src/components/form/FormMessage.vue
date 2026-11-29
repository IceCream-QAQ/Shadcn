<script lang="ts" setup>
import type { HTMLAttributes } from "vue"
import { cn } from "../../lib/cn.js"
import { ErrorMessage } from "vee-validate"
import { toValue } from "vue"
import { useFormField } from "./useFormField.js"

defineOptions({ name: "SFormMessage" })

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()

const { name, formMessageId } = useFormField()
</script>

<template>
  <ErrorMessage
    data-sv-ui
    :id="formMessageId"
    data-slot="form-message"
    as="p"
    :name="toValue(name)"
    :class="cn('sv:text-destructive sv:text-sm', props.class)"
  />
</template>
