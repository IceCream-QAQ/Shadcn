<template>
  <s-switch v-model="enabled" aria-label="邮件通知" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SSwitch } from '@icecreamqaq/shadcn/switch'

const enabled = ref(true)
</script>
