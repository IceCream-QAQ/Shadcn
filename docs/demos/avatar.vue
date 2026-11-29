<template>
  <div class="members" aria-label="项目成员">
    <s-avatar v-for="name in members" :key="name" role="img" :aria-label="name">
      <s-avatar-fallback>{{ name.slice(0, 1) }}</s-avatar-fallback>
    </s-avatar>
  </div>
</template>

<script setup lang="ts">
import { SAvatar, SAvatarFallback } from '@icecreamqaq/shadcn/avatar'

const members = ['林舟', '孟雨', '陈夏']
</script>

<style scoped>
.members { display: flex; gap: 0.75rem; }
</style>
