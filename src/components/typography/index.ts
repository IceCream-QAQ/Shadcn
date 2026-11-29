export { default as STypography, default as Typography } from "./Typography.vue"

export const typographyStyles = {
  h1: ["h1", "sv:scroll-m-20 sv:text-center sv:text-4xl sv:font-extrabold sv:tracking-tight sv:text-balance"],
  h2: ["h2", "sv:scroll-m-20 sv:border-b sv:pb-2 sv:text-3xl sv:font-semibold sv:tracking-tight sv:transition-colors sv:first:mt-0"],
  h3: ["h3", "sv:scroll-m-20 sv:text-2xl sv:font-semibold sv:tracking-tight"],
  h4: ["h4", "sv:scroll-m-20 sv:text-xl sv:font-semibold sv:tracking-tight"],
  p: ["p", "sv:leading-7 sv:[&:not(:first-child)]:mt-6"],
  blockquote: ["blockquote", "sv:mt-6 sv:border-l-2 sv:pl-6 sv:italic"],
  list: ["ul", "sv:my-6 sv:ml-6 sv:list-disc sv:[&>li]:mt-2"],
  code: ["code", "sv:relative sv:rounded sv:bg-muted sv:px-[0.3rem] sv:py-[0.2rem] sv:font-mono sv:text-sm sv:font-semibold"],
  lead: ["p", "sv:text-xl sv:text-muted-foreground"],
  large: ["div", "sv:text-lg sv:font-semibold"],
  small: ["small", "sv:text-sm sv:font-medium sv:leading-none"],
  muted: ["p", "sv:text-sm sv:text-muted-foreground"],
  table: ["table", "sv:my-6 sv:w-full sv:[&_tr]:border-t sv:[&_tr:nth-child(even)]:bg-muted sv:[&_:is(th,td)]:border sv:[&_:is(th,td)]:px-4 sv:[&_:is(th,td)]:py-2 sv:[&_:is(th,td)]:text-start"],
} as const
export type TypographyVariant = keyof typeof typographyStyles
