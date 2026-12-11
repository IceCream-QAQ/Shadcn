<template>
  <s-field-set legend="项目资料" :label-width="88" class="project-fields">
    <s-field label="项目名称" description="此名称会显示在团队的项目列表中。"
      :error="invalid ? '请填写项目名称。' : undefined">
      <s-input v-model="name" required @blur="touched = true" />
    </s-field>
  </s-field-set>
</template>

<script setup lang="ts">
import { computed, ref } from "vue"
import { SField, SFieldSet } from "@icecreamqaq/shadcn/field"
import { SInput } from "@icecreamqaq/shadcn/input"

const name = ref("")
const touched = ref(false)
const invalid = computed(() => touched.value && !name.value.trim())
</script>

<style scoped>
.project-fields { width: min(100%, 34rem); }
</style>
