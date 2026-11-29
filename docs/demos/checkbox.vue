<template>
  <div class="sv:flex sv:items-center sv:gap-2">
    <s-checkbox :id="id" v-model="subscribed" />
    <s-label :for="id">订阅每周更新</s-label>
  </div>
</template>

<script setup lang="ts">
import { ref, useId } from "vue"
import { SCheckbox } from "@icecreamqaq/shadcn/checkbox"
import { SLabel } from "@icecreamqaq/shadcn/label"

const id = useId()
const subscribed = ref<boolean | "indeterminate">(true)
</script>
