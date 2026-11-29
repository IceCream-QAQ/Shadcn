<template>
  <s-field :data-invalid="invalid">
    <s-field-label :for="id">项目名称</s-field-label>
    <s-input :id="id" v-model="name" required :aria-invalid="invalid"
      :aria-describedby="id + (invalid ? '-error' : '-hint')" @blur="touched = true" />
    <s-field-description :id="id + '-hint'">此名称会显示在团队的项目列表中。</s-field-description>
    <s-field-error v-if="invalid" :id="id + '-error'">请填写项目名称。</s-field-error>
  </s-field>
</template>

<script setup lang="ts">
import { computed, ref, useId } from "vue"
import { SField, SFieldDescription, SFieldError, SFieldLabel } from "@icecreamqaq/shadcn/field"
import { SInput } from "@icecreamqaq/shadcn/input"

const id = useId()
const name = ref("")
const touched = ref(false)
const invalid = computed(() => touched.value && !name.value.trim())
</script>
