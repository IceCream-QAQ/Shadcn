<template>
  <div class="sv:flex sv:items-center sv:gap-3">
    <s-toggle v-model="bold" variant="outline" aria-label="加粗预览文字">加粗</s-toggle>
    <span :style="{ fontWeight: bold ? 700 : 400 }">预览文字</span>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SToggle } from "@icecreamqaq/shadcn/toggle"

const bold = ref(false)
</script>
