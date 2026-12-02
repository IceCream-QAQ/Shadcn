<template>
  <s-input v-model="domain" prefix="https://" aria-label="网站域名" placeholder="example.com" class="domain">
    <template #suffix>
      <s-button variant="ghost" size="xs" type="button" :disabled="!domain" @click="domain = ''">清除</s-button>
    </template>
  </s-input>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SButton } from "@icecreamqaq/shadcn/button"
import { SInput } from "@icecreamqaq/shadcn/input"

const domain = ref("example.com")
</script>

<style scoped>
.domain { width: min(100%, 24rem); }
</style>
