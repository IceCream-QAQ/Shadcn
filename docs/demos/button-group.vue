<template>
  <s-button-group aria-label="调整缩放">
    <s-button variant="outline" type="button" :disabled="zoom <= 50" @click="zoom -= 10">缩小</s-button>
    <s-button-group-text aria-live="polite">{{ zoom }}%</s-button-group-text>
    <s-button variant="outline" type="button" :disabled="zoom >= 200" @click="zoom += 10">放大</s-button>
  </s-button-group>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SButton } from "@icecreamqaq/shadcn/button"
import { SButtonGroup, SButtonGroupText } from "@icecreamqaq/shadcn/button-group"

const zoom = ref(100)
</script>
