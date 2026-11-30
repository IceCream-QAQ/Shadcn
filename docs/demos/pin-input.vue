<template>
  <div class="sv:grid sv:gap-2">
    <s-pin-input v-model="digits" :length="4" :groups="[2, 2]" type="number" mask :otp="false" aria-label="四位 PIN 码" />
    <output>已填写 {{ digits.filter(digit => digit !== undefined).length }} / 4 位</output>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SPinInput } from "@icecreamqaq/shadcn/pin-input"

const digits = ref<(number | undefined)[]>([])
</script>
