<template>
  <s-button variant="outline" @click="toggleSubscription">
    {{ subscribed ? '取消订阅' : '订阅发布通知' }}
  </s-button>
  <s-toaster position="bottom-right" close-button />
</template>

<script setup lang="ts">
import { ref, useId } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SToaster, toast } from '@icecreamqaq/shadcn/sonner'

const subscribed = ref(false)
const messageId = useId()

function toggleSubscription() {
  const previous = subscribed.value
  subscribed.value = !previous
  toast.success(subscribed.value ? '已订阅发布通知' : '已取消订阅', {
    id: messageId,
    action: { label: '撤销', onClick: () => { subscribed.value = previous } },
  })
}
</script>
