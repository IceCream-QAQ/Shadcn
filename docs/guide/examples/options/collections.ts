import { defineComponent, h } from 'vue'
import { SAlert, SDataTable, SSelect, STableColumn, type TableColumnOptions } from '@icecreamqaq/shadcn'

export default defineComponent({
  components: { SAlert, SDataTable, SSelect, STableColumn },
  data() {
    const members = [{ id: 1, name: '林舟', team: 'design' }, { id: 2, name: '陈夏', team: 'dev' }]
    const columns: TableColumnOptions<typeof members[number]>[] = [
      { prop: 'id', label: '编号', renderCell: ({ row }) => h('code', String(row.id)) },
    ]
    return {
      team: 'all', members, columns,
      teams: [{ value: 'all', label: '所有团队' }, { value: 'design', label: '设计' }, { value: 'ops', label: '运维' }],
      emptyTitle: h('strong', '该团队暂无成员'),
    }
  },
  computed: {
    visible() { return this.members.filter(row => this.team === 'all' || row.team === this.team) },
  },
})
