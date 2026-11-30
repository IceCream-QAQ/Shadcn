import { defineComponent } from 'vue'
import { SCarousel } from '@icecreamqaq/shadcn/carousel'

const items = [
  { value: 'monday', label: '周一 · 需求讨论' },
  { value: 'friday', label: '周五 · 版本发布' },
]

export default defineComponent({
  components: { SCarousel },
  data() { return { items } },
})
