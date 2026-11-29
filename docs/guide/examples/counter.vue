<template>
  <s-button type="button" variant="outline" @click="count++">
    已点击 {{ count }} 次
  </s-button>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'

const count = ref(0)
</script>
