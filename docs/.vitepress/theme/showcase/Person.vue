<template>
  <s-item class="show-person" :title="name" :description="email">
    <template #media><s-avatar :class="['show-avatar', tone]" :fallback="initials" aria-hidden="true" /></template>
    <template #actions><slot /></template>
  </s-item>
</template>

<script setup lang="ts">
import { SItem } from '@icecreamqaq/shadcn/item'
import { SAvatar } from '@icecreamqaq/shadcn/avatar'
import { computed } from 'vue'

const props = defineProps<{ name: string; email: string; tone: string }>()
const initials = computed(() => props.name.split(' ').map(word => word[0]).join(''))
</script>
