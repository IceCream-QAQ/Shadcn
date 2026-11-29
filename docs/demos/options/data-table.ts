import { defineComponent } from 'vue'
import { tableFeatures, useTable } from '@tanstack/vue-table'
import { SDataTable } from '@icecreamqaq/shadcn/data-table'
import { SInput } from '@icecreamqaq/shadcn/input'

const members = [
  { name: '林舟', team: '产品' },
  { name: '孟雨', team: '设计' },
  { name: '陈夏', team: '工程' },
]

export default defineComponent({
  components: { SDataTable, SInput },
  setup() {
    const table = useTable({
      features: tableFeatures({}),
      data: members,
      columns: [
        { accessorKey: 'name', header: '姓名' },
        { accessorKey: 'team', header: '团队' },
      ],
    })
    return { table }
  },
  data() {
    return { query: '' }
  },
  watch: {
    query(value: string) {
      const data = members.filter(member => member.name.includes(value.trim()))
      this.table.setOptions(previous => ({ ...previous, data }))
    },
  },
})
