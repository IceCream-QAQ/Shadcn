import { defineComponent } from 'vue'
import { SInput } from '@icecreamqaq/shadcn/input'
import { STable, STableColumn } from '@icecreamqaq/shadcn/table'

export default defineComponent({
  components: { SInput, STable, STableColumn },
  data() {
    return { query: '', orders: [
      { id: 'A-102', item: '笔记本', count: 3 },
      { id: 'A-103', item: '可折叠双屏显示器桌面支架（含桌夹和理线配件）', count: 1 },
      { id: 'A-104', item: '文件夹', count: 6 },
    ] }
  },
  computed: {
    visible(): Array<{ id: string; item: string; count: number }> { return this.orders.filter(row => (row.id + row.item).includes(this.query.trim())) },
  },
  methods: {
    total(rows: readonly { count: number }[]) { return rows.reduce((sum, row) => sum + row.count, 0) },
  },
})
