import { defineComponent } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SPopconfirm } from '@icecreamqaq/shadcn/popover'

export default defineComponent({ components: { SButton, SPopconfirm }, data: () => ({ removed: false }) })
