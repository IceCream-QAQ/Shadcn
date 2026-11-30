<template>
  <s-radio-group v-model="frequency" orientation="vertical" aria-label="摘要频率">
    <s-radio-group-item v-for="option in options" :key="option.value" :value="option.value" :label="option.label" />
  </s-radio-group>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SRadioGroup, SRadioGroupItem } from "@icecreamqaq/shadcn/radio-group"

const frequency = ref("weekly")
const options = [
  { value: "daily", label: "每日摘要" },
  { value: "weekly", label: "每周摘要" },
]
</script>
