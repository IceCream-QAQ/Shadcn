import type { VariantProps } from "class-variance-authority"
import type { HTMLAttributes } from "vue"
import { cva } from "class-variance-authority"

export interface SidebarProps {
  side?: "left" | "right"
  variant?: "sidebar" | "floating" | "inset"
  collapsible?: "offcanvas" | "icon" | "none"
  class?: HTMLAttributes["class"]
}

export { default as SSidebar, default as Sidebar } from "./Sidebar.vue"
export { default as SSidebarGroup, default as SidebarGroup } from "./SidebarGroup.vue"
export { default as SSidebarInset, default as SidebarInset } from "./SidebarInset.vue"
export { default as SSidebarMenuItem, default as SidebarMenuItem } from "./SidebarMenuItem.vue"
export { default as SSidebarProvider, default as SidebarProvider } from "./SidebarProvider.vue"
export { default as SSidebarTrigger, default as SidebarTrigger } from "./SidebarTrigger.vue"

export { useSidebar } from "./utils.js"

export const sidebarMenuButtonVariants = cva(
  "sv:peer/menu-button sv:flex sv:w-full sv:items-center sv:gap-2 sv:overflow-hidden sv:rounded-md sv:p-2 sv:text-left sv:text-sm sv:outline-hidden sv:ring-sidebar-ring sv:transition-[width,height,padding] sv:hover:bg-sidebar-accent sv:hover:text-sidebar-accent-foreground sv:focus-visible:ring-2 sv:active:bg-sidebar-accent sv:active:text-sidebar-accent-foreground sv:disabled:pointer-events-none sv:disabled:opacity-50 sv:group-has-data-[sidebar=menu-action]/menu-item:pr-8 sv:aria-disabled:pointer-events-none sv:aria-disabled:opacity-50 sv:data-[active=true]:bg-sidebar-accent sv:data-[active=true]:font-medium sv:data-[active=true]:text-sidebar-accent-foreground sv:data-[state=open]:hover:bg-sidebar-accent sv:data-[state=open]:hover:text-sidebar-accent-foreground sv:group-data-[collapsible=icon]:size-8! sv:group-data-[collapsible=icon]:p-2! sv:[&>span:last-child]:truncate sv:[&>svg]:size-4 sv:[&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "sv:hover:bg-sidebar-accent sv:hover:text-sidebar-accent-foreground",
        outline:
          "sv:bg-background sv:shadow-[0_0_0_1px_var(--sv-sidebar-border)] sv:hover:bg-sidebar-accent sv:hover:text-sidebar-accent-foreground sv:hover:shadow-[0_0_0_1px_var(--sv-sidebar-accent)]",
      },
      size: {
        default: "sv:h-8 sv:text-sm",
        sm: "sv:h-7 sv:text-xs",
        lg: "sv:h-12 sv:text-sm sv:group-data-[collapsible=icon]:p-0!",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

export type SidebarMenuButtonVariants = VariantProps<typeof sidebarMenuButtonVariants>
export type { SidebarItemOption } from "./types.js"
