import { defineComponent, useId } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import {
  SDialog,
  SDialogClose,
  SDialogContent,
  SDialogDescription,
  SDialogFooter,
  SDialogHeader,
  SDialogTitle,
  SDialogTrigger,
} from '@icecreamqaq/shadcn/dialog'
import { SInput } from '@icecreamqaq/shadcn/input'
import { SLabel } from '@icecreamqaq/shadcn/label'

export default defineComponent({
  components: {
    SButton,
    SDialog,
    SDialogClose,
    SDialogContent,
    SDialogDescription,
    SDialogFooter,
    SDialogHeader,
    SDialogTitle,
    SDialogTrigger,
    SInput,
    SLabel,
  },
  setup() {
    return { inputId: useId() }
  },
  data() {
    const name = '设计系统'
    return { name, draft: name, open: false }
  },
  methods: {
    save() {
      const name = this.draft.trim()
      if (!name) return
      this.name = name
      this.open = false
    },
  },
})
