import { defineComponent } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'

export default defineComponent({
  components: { SButton },
  data() {
    return {
      size: 'default' as 'sm' | 'default' | 'lg',
      loading: false,
      variants: ['default', 'secondary', 'outline', 'destructive', 'ghost', 'link'] as const,
    }
  },
})
