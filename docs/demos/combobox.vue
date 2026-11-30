<template>
  <s-combobox v-model="city" :options="cities" placeholder="选择城市" aria-label="选择城市">
    <template #option="{ option }">{{ option.label }}</template>
    <template #empty>没有匹配的城市</template>
  </s-combobox>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SCombobox } from "@icecreamqaq/shadcn/combobox"

const cities = ["上海", "杭州", "成都", "厦门"].map(label => ({ value: label, label }))
const city = ref("")
</script>
