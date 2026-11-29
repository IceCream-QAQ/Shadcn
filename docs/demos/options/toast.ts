import { defineComponent } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SToastToaster, toast } from '@icecreamqaq/shadcn/toast'

export default defineComponent({
  components: { SButton, SToastToaster },
  data() {
    return { revision: 0 }
  },
  methods: {
    saveDraft() {
      this.revision++
      toast({
        title: '已保存草稿',
        description: '当前版本为第 ' + this.revision + ' 稿。',
        duration: 3500,
      })
    },
  },
})
