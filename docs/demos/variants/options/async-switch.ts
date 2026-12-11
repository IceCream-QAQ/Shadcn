import { defineComponent } from 'vue'
import { createDialogService, SDialogProvider } from '@icecreamqaq/shadcn/alert-dialog'
import { SSwitch } from '@icecreamqaq/shadcn/switch'

export default defineComponent({
  components: { SSwitch, SDialogProvider },
  data: () => ({ enabled: false, dialogs: createDialogService() }),
  methods: { check(next: boolean) { return this.dialogs.confirm(next ? '启用自动续费？' : '关闭自动续费？') } },
})
