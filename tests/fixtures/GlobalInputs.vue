<script setup lang="ts">
import { ref } from "vue"

const value = ref("")
</script>

<template>
  <SInput v-model="value" aria-label="PascalCase input" />
  <s-input v-model="value" aria-label="Kebab-case input" />
  <s-input class="sv:h-10 sv:px-6" aria-label="Override input" />
</template>
