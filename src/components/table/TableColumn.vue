<script setup lang="ts" generic="Row = Record<string, any>">
import type { TableCellScope, TableColumnOptions, TableHeaderScope } from "./columns.js"

defineOptions({ name: "STableColumn" })
defineProps<TableColumnOptions<Row>>()
defineSlots<{ default?(scope: TableCellScope<Row>): any; header?(scope: TableHeaderScope<Row>): any; columns?(): any }>()
</script>

<template></template>
