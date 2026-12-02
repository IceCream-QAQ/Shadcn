<template>
  <s-checkbox-group v-model="channels" aria-label="通知渠道">
    <s-checkbox value="email" label="邮件通知" />
    <s-checkbox value="app" label="站内通知" />
    <s-checkbox value="sms" label="短信通知" disabled />
  </s-checkbox-group>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { SCheckbox } from "@icecreamqaq/shadcn/checkbox"
import { SCheckboxGroup } from "@icecreamqaq/shadcn/checkbox-group"

const channels = ref(["email"])
</script>
