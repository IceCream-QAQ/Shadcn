import { defineComponent } from 'vue'
import {
  STable, STableBody, STableCaption, STableCell, STableHead, STableHeader, STableRow,
} from '@icecreamqaq/shadcn/table'

export default defineComponent({
  components: { STable, STableBody, STableCaption, STableCell, STableHead, STableHeader, STableRow },
  data() {
    return {
      orders: [
        { id: 'A-102', item: '笔记本', count: 3 },
        { id: 'A-103', item: '桌面支架', count: 1 },
        { id: 'A-104', item: '文件夹', count: 6 },
      ],
    }
  },
})
