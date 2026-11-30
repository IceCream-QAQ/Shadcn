<template>
  <s-form class="sv:grid sv:gap-4" @submit="values => saved = String(values.name)">
    <s-form-field name="name" label="显示名称" description="成员会在评论旁看到这个名称。" validate-on-input :rules="validateName">
      <template #control="{ componentField }"><s-input v-bind="componentField" autocomplete="nickname" /></template>
      <template #error="{ message }">{{ message }}</template>
    </s-form-field>
    <s-button type="submit">保存名称</s-button>
    <output v-if="saved">已保存「{{ saved }}」</output>
  </s-form>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SButton } from "@icecreamqaq/shadcn/button"
import { SForm, SFormField } from "@icecreamqaq/shadcn/form"
import { SInput } from "@icecreamqaq/shadcn/input"

const saved = ref("")
function validateName(value: unknown) {
  return (typeof value === "string" && value.trim().length >= 2) || "名称至少需要两个字符。"
}
</script>
