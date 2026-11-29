<template>
  <div class="activity">
    <span>设计稿已归档</span>
    <s-marker variant="separator">
      <s-marker-icon><clock-icon /></s-marker-icon>
      <s-marker-content>今天</s-marker-content>
    </s-marker>
    <span>新评审已开始</span>
  </div>
</template>

<script setup lang="ts">
import { Clock as ClockIcon } from '@lucide/vue'
import { SMarker, SMarkerContent, SMarkerIcon } from '@icecreamqaq/shadcn/marker'
</script>

<style scoped>
.activity { display: grid; gap: 0.75rem; width: min(100%, 23rem); }
</style>
