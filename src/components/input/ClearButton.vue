<script setup lang="ts">
import { X } from "@lucide/vue"
import Button from "../button/Button.vue"

defineProps<{ label: string }>()
</script>

<template>
  <Button type="button" variant="ghost" size="icon-xs" :aria-label="label" @mousedown.prevent>
    <X aria-hidden="true" />
  </Button>
</template>
