<template>
  <s-popover v-model:open="open" :content-props="{ align: 'start', 'aria-label': '画布缩放' }">
    <template #trigger><s-button variant="outline">缩放 · {{ zoom }}%</s-button></template>
    <div class="sv:grid sv:gap-3">
      <strong>画布缩放</strong>
      <div class="sv:flex sv:gap-2">
        <s-button v-for="size in [75, 100, 125]" :key="size" size="sm"
          :variant="zoom === size ? 'default' : 'outline'" :aria-pressed="zoom === size"
          @click="zoom = size; open = false">{{ size }}%</s-button>
      </div>
    </div>
  </s-popover>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SPopover } from '@icecreamqaq/shadcn/popover'

const zoom = ref(100)
const open = ref(false)
</script>
