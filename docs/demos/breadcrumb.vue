<template>
  <div class="sv:grid sv:gap-4">
    <s-breadcrumb aria-label="文件夹路径">
      <s-breadcrumb-list>
        <template v-for="(folder, index) in folders.slice(0, depth + 1)" :key="folder">
          <s-breadcrumb-separator v-if="index" />
          <s-breadcrumb-item>
            <s-breadcrumb-page v-if="index === depth">{{ folder }}</s-breadcrumb-page>
            <s-breadcrumb-link v-else as="button" type="button" @click="depth = index">
              {{ folder }}
            </s-breadcrumb-link>
          </s-breadcrumb-item>
        </template>
      </s-breadcrumb-list>
    </s-breadcrumb>
    <s-button v-if="depth < folders.length - 1" variant="outline" size="sm" @click="depth++">
      打开{{ folders[depth + 1] }}
    </s-button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SBreadcrumb, SBreadcrumbItem, SBreadcrumbLink, SBreadcrumbList, SBreadcrumbPage, SBreadcrumbSeparator } from '@icecreamqaq/shadcn/breadcrumb'
import { SButton } from '@icecreamqaq/shadcn/button'

const folders = ['工作区', '设计系统', '发布记录']
const depth = ref(2)
</script>
