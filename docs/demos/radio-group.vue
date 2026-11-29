<template>
  <s-radio-group v-model="frequency" orientation="vertical" aria-label="摘要频率">
    <div v-for="option in options" :key="option.value" class="sv:flex sv:items-center sv:gap-2">
      <s-radio-group-item :id="id + option.value" :value="option.value" />
      <s-label :for="id + option.value">{{ option.label }}</s-label>
    </div>
  </s-radio-group>
</template>

<script setup lang="ts">
import { ref, useId } from "vue"
import { SLabel } from "@icecreamqaq/shadcn/label"
import { SRadioGroup, SRadioGroupItem } from "@icecreamqaq/shadcn/radio-group"

const id = useId()
const frequency = ref("weekly")
const options = [
  { value: "daily", label: "每日摘要" },
  { value: "weekly", label: "每周摘要" },
]
</script>
