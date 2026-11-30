<template>
  <div class="sv:grid sv:gap-4">
    <s-breadcrumb aria-label="文件夹路径">
      <s-breadcrumb-item v-for="(folder, index) in folders.slice(0, depth + 1)" :key="folder"
        :current="index === depth" :as="index === depth ? undefined : 'button'" :label="folder" @click="depth = index" />
    </s-breadcrumb>
    <s-button v-if="depth < folders.length - 1" variant="outline" size="sm" @click="depth++">
      打开{{ folders[depth + 1] }}
    </s-button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SBreadcrumb, SBreadcrumbItem } from '@icecreamqaq/shadcn/breadcrumb'
import { SButton } from '@icecreamqaq/shadcn/button'

const folders = ['工作区', '设计系统', '发布记录']
const depth = ref(2)
</script>
