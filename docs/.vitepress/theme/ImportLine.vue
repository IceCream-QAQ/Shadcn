<template>
  <div class="import-line">
    <braces :size="16" aria-hidden="true" />
    <code>{{ statement }}</code>
    <button type="button" class="doc-icon-button" :aria-label="copied ? '已复制导入语句' : '复制导入语句'" title="复制导入语句" @click="copy(statement)">
      <component :is="copied ? Check : Copy" :size="15" aria-hidden="true" />
    </button>
    <span class="doc-visually-hidden" role="status">{{ copied ? '已复制导入语句' : '' }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useClipboard } from '@vueuse/core'
import { Braces, Check, Copy } from '@lucide/vue'
const props = defineProps<{ name: string; group: string }>()
const statement = computed(() => `import { ${props.name} } from '@icecreamqaq/shadcn/${props.group}'`)
const { copy, copied } = useClipboard({ legacy: true })
</script>
