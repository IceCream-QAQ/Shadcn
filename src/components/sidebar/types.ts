import type { DisplayAble } from "../../lib/display-able.js"
import type { MenuOption } from "../menu/types.js"

export interface SidebarItemOption extends MenuOption {
  tooltip?: DisplayAble
  icon?: DisplayAble
  badge?: DisplayAble
  children?: readonly SidebarItemOption[]
}
