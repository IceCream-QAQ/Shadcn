<script setup lang="ts" generic="
  Row = Record<string, any>, Key extends Extract<keyof Row, string> = Extract<keyof Row, string>,
  Value = string extends keyof Row ? unknown : Row[Key]
">
import type { ColumnDefinition, TableCellScope, TableHeaderScope } from "./columns.js"

defineOptions({ name: "STableColumn" })
defineProps<ColumnDefinition<Row, Value, Key>>()
defineSlots<{
  default?(scope: TableCellScope<Row, Value>): any
  cell?(scope: TableCellScope<Row, Value>): any
  overflow?(scope: TableCellScope<Row, Value>): any
  label?(scope: TableHeaderScope<Row>): any
  header?(scope: TableHeaderScope<Row>): any
  columns?(): any
}>()
</script>

<template></template>
