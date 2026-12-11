import { defineComponent } from 'vue'
import { SImageViewer } from '@icecreamqaq/shadcn/image-viewer'

export default defineComponent({
  components: { SImageViewer },
  data: () => ({
    images: [
      { src: '/examples/range-calendar.png', alt: '日期区间截图' },
      { src: '/examples/table.png', alt: '工单列表截图' },
    ],
  }),
})
