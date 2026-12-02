<template>
  <div class="sv:grid sv:gap-2">
    <s-input-otp v-model="pin" mask :maxlength="4" :groups="[2, 2]"
      inputmode="numeric" pattern="^[0-9]*$" autocomplete="off" aria-label="四位 PIN 码" />
    <output>已填写 {{ pin.length }} / 4 位</output>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SInputOtp } from "@icecreamqaq/shadcn/input-otp"

const pin = ref("")
</script>
