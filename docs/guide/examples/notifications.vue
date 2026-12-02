<template>
  <s-switch v-model="enabled">邮件通知</s-switch>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SSwitch } from '@icecreamqaq/shadcn/switch'

const enabled = ref(true)
</script>
