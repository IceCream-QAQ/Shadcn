import { defineComponent } from 'vue'
import { SMenu, SMenuItem, SSelect, SSelectItem, SSubMenu } from '@icecreamqaq/shadcn'

export default defineComponent({
  components: { SMenu, SMenuItem, SSelect, SSelectItem, SSubMenu },
  data() { return { page: 'members' } },
})
