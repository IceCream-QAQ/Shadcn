<template>
  <div class="doc-api-code">
    <div v-show="apiStyle === 'composition'" data-api-style="composition"><slot name="composition" /></div>
    <div v-show="apiStyle === 'options'" data-api-style="options"><slot name="options" /></div>
  </div>
</template>

<script setup lang="ts">
import { useApiStyle } from "./api-style"

const apiStyle = useApiStyle()
</script>
