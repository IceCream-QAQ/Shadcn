export type ValueAble<T> = T | (() => T) | Promise<T> | (() => Promise<T>)
