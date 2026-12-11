<template>
  <div class="sv:grid sv:gap-2">
    <s-label :for="id">工作邮箱</s-label>
    <s-input :id="id" v-model="email" type="email" autocomplete="email" placeholder="name@example.com" clearable clear-label="清除邮箱" />
  </div>
</template>

<script setup lang="ts">
import { ref, useId } from "vue"
import { SInput } from "@icecreamqaq/shadcn/input"
import { SLabel } from "@icecreamqaq/shadcn/label"

const id = useId()
const email = ref("")
</script>
