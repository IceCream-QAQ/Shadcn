<template>
  <s-field label="项目名称" description="此名称会显示在团队的项目列表中。"
    :error="invalid ? '请填写项目名称。' : undefined">
    <s-input v-model="name" required @blur="touched = true" />
  </s-field>
</template>

<script setup lang="ts">
import { computed, ref } from "vue"
import { SField } from "@icecreamqaq/shadcn/field"
import { SInput } from "@icecreamqaq/shadcn/input"

const name = ref("")
const touched = ref(false)
const invalid = computed(() => touched.value && !name.value.trim())
</script>
