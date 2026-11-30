import { defineComponent } from 'vue'
import { SButton } from '@icecreamqaq/shadcn/button'
import { SDropdownMenu, SMenuGroup, SMenuItem } from '@icecreamqaq/shadcn/dropdown-menu'

export default defineComponent({
  components: { SButton, SDropdownMenu, SMenuGroup, SMenuItem },
  data() {
    return { sort: '最近更新' }
  },
})
