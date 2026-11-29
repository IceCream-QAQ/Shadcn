<template>
  <div class="sv:grid sv:gap-2">
    <s-input-otp :maxlength="6" inputmode="numeric" pattern="^[0-9]*$" aria-label="六位验证码"
      @input="value => length = value.length">
      <s-input-otp-group><s-input-otp-slot v-for="i in 3" :key="i" :index="i - 1" /></s-input-otp-group>
      <s-input-otp-separator />
      <s-input-otp-group><s-input-otp-slot v-for="i in 3" :key="i" :index="i + 2" /></s-input-otp-group>
    </s-input-otp>
    <output>已输入 {{ length }} / 6 位</output>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SInputOtp, SInputOtpGroup, SInputOtpSeparator, SInputOtpSlot } from "@icecreamqaq/shadcn/input-otp"

const length = ref(0)
</script>
