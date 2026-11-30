import { defineComponent } from 'vue'
import VisAxis from '@unovis/vue/components/axis'
import VisGroupedBar from '@unovis/vue/components/grouped-bar'
import VisXyContainer from '@unovis/vue/containers/xy-container'
import { SChartContainer, SChartLegendContent, type ChartConfig } from '@icecreamqaq/shadcn/chart'

interface Visit {
  day: number
  count: number
}

export default defineComponent({
  components: { SChartContainer, SChartLegendContent, VisAxis, VisGroupedBar, VisXyContainer },
  data() {
    return {
      visits: [38, 52, 46, 67, 58].map((count, day) => ({ day, count })),
      weekdays: ['周一', '周二', '周三', '周四', '周五'],
      config: {
        visits: { label: '访问人数', color: 'var(--sv-primary)' },
      } satisfies ChartConfig,
    }
  },
  methods: {
    x(row: Visit) { return row.day },
    y(row: Visit) { return row.count },
    formatDay(tick: number | Date) {
      return this.weekdays[Number(tick)] ?? ''
    },
  },
})
