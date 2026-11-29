<template>
  <div class="sv:grid sv:gap-2">
    <s-label :for="id">收件人</s-label>
    <s-input :id="id" autocomplete="name" placeholder="请输入姓名" />
  </div>
</template>

<script setup lang="ts">
import { useId } from "vue"
import { SInput } from "@icecreamqaq/shadcn/input"
import { SLabel } from "@icecreamqaq/shadcn/label"

const id = useId()
</script>
