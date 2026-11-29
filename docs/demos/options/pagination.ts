import { defineComponent } from 'vue'
import {
  SPagination,
  SPaginationContent,
  SPaginationEllipsis,
  SPaginationItem,
  SPaginationNext,
  SPaginationPrevious,
} from '@icecreamqaq/shadcn/pagination'

export default defineComponent({
  components: {
    SPagination,
    SPaginationContent,
    SPaginationEllipsis,
    SPaginationItem,
    SPaginationNext,
    SPaginationPrevious,
  },
  data() {
    return { page: 1, total: 36, pageSize: 6 }
  },
})
