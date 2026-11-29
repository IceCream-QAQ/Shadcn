<template>
  <div class="panels">
    <s-resizable-panel-group direction="horizontal">
      <s-resizable-panel :default-size="38" :min-size="20">
        <div class="panel">文件目录</div>
      </s-resizable-panel>
      <s-resizable-handle with-handle aria-label="调整目录宽度" />
      <s-resizable-panel :default-size="62" :min-size="30">
        <div class="panel">文档预览</div>
      </s-resizable-panel>
    </s-resizable-panel-group>
  </div>
</template>

<script setup lang="ts">
import { SResizableHandle, SResizablePanel, SResizablePanelGroup } from '@icecreamqaq/shadcn/resizable'
</script>

<style scoped>
.panels { width: min(100%, 30rem); height: 9rem; overflow: hidden; border: 1px solid var(--sv-border); border-radius: var(--sv-radius); }
.panel { height: 100%; display: grid; place-items: center; font-size: .875rem; }
</style>
