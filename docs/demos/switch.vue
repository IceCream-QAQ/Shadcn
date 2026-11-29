<template>
  <div class="sv:flex sv:items-center sv:gap-3">
    <s-switch :id="id" v-model="enabled" />
    <s-label :for="id">自动保存草稿</s-label>
  </div>
</template>

<script setup lang="ts">
import { ref, useId } from "vue"
import { SLabel } from "@icecreamqaq/shadcn/label"
import { SSwitch } from "@icecreamqaq/shadcn/switch"

const id = useId()
const enabled = ref(true)
</script>
