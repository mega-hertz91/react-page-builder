import z from "zod"
import { PageBlockSchema, DroppedBlockSchema, BLOCK_PROPS_SCHEMAS } from "./schema"

// 1. Общий Discriminated Union всех блоков
export type PageBlock = z.infer<typeof PageBlockSchema>

// 2. Автоматически выводим 'hero' | 'cta'
export type BlockType = PageBlock["type"]

// 3. Генерируем карту пропсов { hero: HeroProps; cta: CtaProps } через Mapped Type + Extract!
export type BlockPropsMap = {
  [K in BlockType]: Extract<PageBlock, { type: K }>["props"]
}

export type BlockProps<T extends BlockType> = z.infer<
  (typeof BLOCK_PROPS_SCHEMAS)[T]
>

// 4. Утилита для конкретного экземпляра блока (например, BlockInstance<'hero'>)
export type BlockInstance<T extends BlockType> = Extract<PageBlock, { type: T }>

/**
 • [K in BlockType] пробегает по 'hero' | 'cta'.
 • Extract<PageBlock, { type: K }> выдергивает из объединения PageBlock только тот объект, у которого поле type равно K.
 • ["props"] забирает тип поля props из этого объекта.
 • Результат: Если завтра вы добавите PricingBlockSchema в массив z.discriminatedUnion, все типы (PageBlock, BlockType, BlockPropsMap, BLOCK_COMPONENTS и экшены стора Zustand) обновятся автоматически по цепочке!
 */

export type DroppedBlock = z.infer<typeof DroppedBlockSchema>

/**
 * Fields type input
 */
export type FieldType =
  | "text"
  | "checkbox"
  | "textarea"
  | "select"
  | "radio"
  | "date"
  | "number"
  | "email"
  | "password"
  | "url"
  | "tel"
  | "file"
  | "range"
  | "color"
  | "time"
  | "week"
  | "month"

export interface SelectOption {
  label: string
  value: string
}

/**
 * Common field props
 */
export interface FormFieldType {
  name: string // Ключ поля (пойдет в name инпута для FormData) TODO: можно в дальнейшем отказаться, name будет браться из ключа объекта схемы
  label: string // Заголовок над полем
  type: FieldType // Тип компонента из Shadcn
  placeholder?: string // Плейсхолдер
  description?: string // Подсказка под полем (FormDescription)
  defaultValue?: string | number | boolean
  required?: boolean
  options?: SelectOption[] // Для type: 'select'
  validation?: z.ZodType // Схема валидации конкретного поля (пригодится и для Zod, и для RHF)
}
