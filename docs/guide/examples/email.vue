<template>
  <s-input v-model="email" type="email" aria-label="工作邮箱" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SInput } from '@icecreamqaq/shadcn/input'

const email = ref('')
</script>
