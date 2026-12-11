<template>
  <div class="sv:grid sv:gap-2">
    <s-label :for="id">参会人数</s-label>
    <s-number-field :id="id" v-model="seats" :min="1" :max="12" :step="1" locale="zh-CN" unit="人" />
  </div>
</template>

<script setup lang="ts">
import { ref, useId } from "vue"
import { SLabel } from "@icecreamqaq/shadcn/label"
import { SNumberField } from "@icecreamqaq/shadcn/number-field"

const id = useId()
const seats = ref<number | undefined>(3)
</script>
