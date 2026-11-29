<template>
  <div class="sv:flex sv:items-center sv:gap-2">
    <s-button type="button" :disabled="saved" @click="saved = true">
      {{ saved ? "已保存" : "保存更改" }}
    </s-button>
    <s-button type="button" variant="outline" @click="saved = false">重置</s-button>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SButton } from "@icecreamqaq/shadcn/button"

const saved = ref(false)
</script>
