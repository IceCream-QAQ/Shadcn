import { defineComponent } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import {
  SDropdownMenu,
  SDropdownMenuContent,
  SDropdownMenuLabel,
  SDropdownMenuRadioGroup,
  SDropdownMenuRadioItem,
  SDropdownMenuTrigger,
} from '@icecreamqaq/shadcn/dropdown-menu'

export default defineComponent({
  components: {
    SButton,
    SDropdownMenu,
    SDropdownMenuContent,
    SDropdownMenuLabel,
    SDropdownMenuRadioGroup,
    SDropdownMenuRadioItem,
    SDropdownMenuTrigger,
  },
  data() {
    return { sort: '最近更新' }
  },
})
