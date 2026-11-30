import { defineComponent } from 'vue'
import { SPagination } from '@icecreamqaq/shadcn/pagination'

export default defineComponent({
  components: { SPagination },
  data() {
    return { page: 1, total: 36, pageSize: 6 }
  },
})
