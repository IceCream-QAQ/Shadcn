<script setup lang="ts">
defineOptions({ name: "SNavigationMenuIndicator" })
defineProps<{ orientation?: "horizontal" | "vertical" }>()
</script>

<template>
  <div
    data-sv-ui data-slot="navigation-menu-indicator" data-state="visible" :data-orientation="orientation ?? 'horizontal'"
    aria-hidden="true"
    class="sv:group/nav-indicator sv:pointer-events-none sv:absolute sv:z-[1] sv:flex sv:items-end sv:justify-center sv:overflow-hidden sv:animate-in sv:fade-in
      sv:data-[orientation=horizontal]:inset-x-0 sv:data-[orientation=horizontal]:top-full sv:data-[orientation=horizontal]:h-1.5
      sv:data-[orientation=vertical]:inset-y-0 sv:data-[orientation=vertical]:start-full sv:data-[orientation=vertical]:w-1.5 sv:data-[orientation=vertical]:items-center"
  >
    <div data-sv-ui class="sv:relative sv:top-[60%] sv:size-2 sv:shrink-0 sv:rotate-45 sv:rounded-tl-sm sv:bg-border sv:shadow-md sv:group-data-[orientation=vertical]/nav-indicator:top-0 sv:group-data-[orientation=vertical]/nav-indicator:start-[60%]" />
  </div>
</template>
