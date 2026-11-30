<template>
  <s-button-group separated aria-label="调整缩放">
    <s-button variant="outline" type="button" :disabled="zoom <= 50" @click="zoom -= 10">缩小</s-button>
    <output class="sv:flex sv:items-center sv:px-3" aria-live="polite">{{ zoom }}%</output>
    <s-button variant="outline" type="button" :disabled="zoom >= 200" @click="zoom += 10">放大</s-button>
  </s-button-group>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SButton } from "@icecreamqaq/shadcn/button"
import { SButtonGroup } from "@icecreamqaq/shadcn/button-group"

const zoom = ref(100)
</script>
