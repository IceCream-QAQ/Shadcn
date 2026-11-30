import { defineComponent } from 'vue'
import { SCarousel, SCarouselItem } from '@icecreamqaq/shadcn/carousel'

export default defineComponent({
  components: { SCarousel, SCarouselItem },
  data() {
    return { events: ['周一 · 需求讨论', '周三 · 设计评审', '周五 · 版本发布'] }
  },
})
