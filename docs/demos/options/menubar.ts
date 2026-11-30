import { defineComponent } from 'vue'
import { SMenubar, SSubMenu, SMenuItem, SMenuGroup } from '@icecreamqaq/shadcn/menubar'

export default defineComponent({
  components: { SMenubar, SSubMenu, SMenuItem, SMenuGroup },
  data() {
    return { documentName: '项目简报', view: '阅读' }
  },
})
