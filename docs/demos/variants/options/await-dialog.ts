import { defineComponent } from 'vue'
import { createDialogService, SDialogProvider } from '@icecreamqaq/shadcn/alert-dialog'
import { SButton } from '@icecreamqaq/shadcn/button'

export default defineComponent({
  components: { SButton, SDialogProvider },
  data: () => ({ dialogs: createDialogService() }),
  methods: {
    async archive() {
      if (await this.dialogs.confirm({ title: '归档报告？', confirmLabel: '归档' })) {
        await this.dialogs.alert('报告已归档')
      }
    },
  },
})
