<template>
  <div class="volume">
    <output>音量 {{ volume[0] }}%</output>
    <s-slider v-model="volume" :min="0" :max="100" :step="5" aria-label="音量" />
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SSlider } from "@icecreamqaq/shadcn/slider"

const volume = ref([45])
</script>

<style scoped>
.volume { display: grid; gap: 1rem; width: min(16rem, 100%); }
</style>
