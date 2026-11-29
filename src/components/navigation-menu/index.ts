import { cva } from "class-variance-authority"

export { default as SNavigationMenu, default as NavigationMenu } from "./NavigationMenu.vue"
export { default as SNavigationMenuContent, default as NavigationMenuContent } from "./NavigationMenuContent.vue"
export {
  default as SNavigationMenuIndicator, default as NavigationMenuIndicator,
} from "./NavigationMenuIndicator.vue"
export { default as SNavigationMenuItem, default as NavigationMenuItem } from "./NavigationMenuItem.vue"
export { default as SNavigationMenuLink, default as NavigationMenuLink } from "./NavigationMenuLink.vue"
export { default as SNavigationMenuList, default as NavigationMenuList } from "./NavigationMenuList.vue"
export { default as SNavigationMenuTrigger, default as NavigationMenuTrigger } from "./NavigationMenuTrigger.vue"
export { default as SNavigationMenuViewport, default as NavigationMenuViewport } from "./NavigationMenuViewport.vue"

export const navigationMenuTriggerStyle = cva(
  "sv:group sv:inline-flex sv:h-9 sv:w-max sv:items-center sv:justify-center sv:rounded-md sv:bg-background sv:px-4 sv:py-2 sv:text-sm sv:font-medium sv:hover:bg-accent sv:hover:text-accent-foreground sv:focus:bg-accent sv:focus:text-accent-foreground sv:disabled:pointer-events-none sv:disabled:opacity-50 sv:data-[state=open]:hover:bg-accent sv:data-[state=open]:text-accent-foreground sv:data-[state=open]:focus:bg-accent sv:data-[state=open]:bg-accent/50 sv:focus-visible:ring-ring/50 sv:outline-none sv:transition-[color,box-shadow] sv:focus-visible:ring-3 sv:focus-visible:outline-1",
)
