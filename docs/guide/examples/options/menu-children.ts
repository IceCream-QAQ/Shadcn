import { defineComponent } from 'vue'
import { SMenu, SMenuItem, SOption, SSelect, SSubMenu } from '@icecreamqaq/shadcn'

export default defineComponent({
  components: { SMenu, SMenuItem, SOption, SSelect, SSubMenu },
  data() { return { page: 'members' } },
})
