<script setup lang="ts">
import type { TourStepOptions, TourStepScope } from "./types.js"

defineOptions({ name: "STourStep" })
defineProps<TourStepOptions>()
defineSlots<{ title?(scope: TourStepScope): any; description?(scope: TourStepScope): any; default?(scope: TourStepScope): any }>()
</script>

<template></template>
