<template>
  <s-input-group v-model="domain" :input-props="{ 'aria-label': '网站域名', placeholder: 'example.com' }">
    <template #prefix>https://</template>
    <template #suffix>
      <s-input-group-button type="button" :disabled="!domain" @click="domain = ''">清除</s-input-group-button>
    </template>
  </s-input-group>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SInputGroup, SInputGroupButton } from "@icecreamqaq/shadcn/input-group"

const domain = ref("example.com")
</script>
