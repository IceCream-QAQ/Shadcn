<template>
  <div class="sv:grid sv:gap-2">
    <s-pin-input v-model="digits" type="number" mask :otp="false" aria-label="四位 PIN 码">
      <s-pin-input-group>
        <s-pin-input-slot v-for="i in 4" :key="i" :index="i - 1" :aria-label="'第 ' + i + ' 位'" />
      </s-pin-input-group>
    </s-pin-input>
    <output>已填写 {{ digits.filter(digit => digit !== undefined).length }} / 4 位</output>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SPinInput, SPinInputGroup, SPinInputSlot } from "@icecreamqaq/shadcn/pin-input"

const digits = ref<(number | undefined)[]>([])
</script>
