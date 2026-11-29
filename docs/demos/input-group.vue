<template>
  <s-input-group>
    <s-input-group-addon><s-input-group-text>https://</s-input-group-text></s-input-group-addon>
    <s-input-group-input v-model="domain" aria-label="网站域名" placeholder="example.com" />
    <s-input-group-addon align="inline-end">
      <s-input-group-button type="button" :disabled="!domain" @click="domain = ''">清除</s-input-group-button>
    </s-input-group-addon>
  </s-input-group>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SInputGroup, SInputGroupAddon, SInputGroupButton, SInputGroupInput, SInputGroupText } from "@icecreamqaq/shadcn/input-group"

const domain = ref("example.com")
</script>
