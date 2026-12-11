<template>
  <s-image-viewer :images="images" />
</template>

<script setup lang="ts">
import { SImageViewer } from '@icecreamqaq/shadcn/image-viewer'

const images = [
  { src: '/examples/range-calendar.png', alt: '日期区间截图' },
  { src: '/examples/table.png', alt: '工单列表截图' },
]
</script>
