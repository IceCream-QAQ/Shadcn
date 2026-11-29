import { defineComponent } from 'vue'
import {
  SNavigationMenu,
  SNavigationMenuContent,
  SNavigationMenuItem,
  SNavigationMenuLink,
  SNavigationMenuList,
  SNavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@icecreamqaq/shadcn/navigation-menu'

export default defineComponent({
  components: {
    SNavigationMenu,
    SNavigationMenuContent,
    SNavigationMenuItem,
    SNavigationMenuLink,
    SNavigationMenuList,
    SNavigationMenuTrigger,
  },
  methods: { navigationMenuTriggerStyle },
})
