<template>
  <div class="sv:grid sv:gap-2">
    <s-input-otp :maxlength="6" :groups="[3, 3]" inputmode="numeric" pattern="^[0-9]*$" aria-label="六位验证码"
      @input="value => length = value.length" />
    <output>已输入 {{ length }} / 6 位</output>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SInputOtp } from "@icecreamqaq/shadcn/input-otp"

const length = ref(0)
</script>
