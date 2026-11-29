<template>
  <s-number-field :id="id" v-model="seats" :min="1" :max="12" :step="1" locale="zh-CN">
    <s-label :for="id">参会人数</s-label>
    <s-number-field-content>
      <s-number-field-decrement aria-label="减少人数" />
      <s-number-field-input />
      <s-number-field-increment aria-label="增加人数" />
    </s-number-field-content>
  </s-number-field>
</template>

<script setup lang="ts">
import { ref, useId } from "vue"
import { SLabel } from "@icecreamqaq/shadcn/label"
import {
  SNumberField, SNumberFieldContent, SNumberFieldDecrement, SNumberFieldIncrement, SNumberFieldInput,
} from "@icecreamqaq/shadcn/number-field"

const id = useId()
const seats = ref<number | undefined>(3)
</script>
