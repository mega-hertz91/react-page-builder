import z from "zod"
import { Hero, Cta } from "@/components/blocks"

export const BLOCK_COMPONENTS = {
  hero: Hero,
  cta: Cta,
} as const

const BaseBlockSchema = z.object({
  id: z.string().min(1),
});

const HeroBlockSchema = BaseBlockSchema.extend({
  type: z.literal("hero"),
  props: z.object({
    title: z.string().min(10, "Title must be at least 10 characters long"),
    subtitle: z.string().min(20, "Subtitle must be at least 20 characters long"),
    buttonText: z.string().min(1, "Button text must be at least 1 character long"),
  }),
});

const CtaBlockSchema = BaseBlockSchema.extend({
  type: z.literal("cta"),
  props: z.object({
    title: z.string().min(10),
    description: z.string().min(10),
  }),
});

export const PageBlockSchema = z.discriminatedUnion("type", [
  HeroBlockSchema,
  CtaBlockSchema,
]);

// 1. Общий Discriminated Union всех блоков
export type PageBlock = z.infer<typeof PageBlockSchema>;

// 2. Автоматически выводим 'hero' | 'cta'
export type BlockType = PageBlock["type"];

// 3. Генерируем карту пропсов { hero: HeroProps; cta: CtaProps } через Mapped Type + Extract!
export type BlockPropsMap = {
  [K in BlockType]: Extract<PageBlock, { type: K }>["props"];
};

// 4. Утилита для конкретного экземпляра блока (например, BlockInstance<'hero'>)
export type BlockInstance<T extends BlockType> = Extract<PageBlock, { type: T }>;

/**
 • [K in BlockType] пробегает по 'hero' | 'cta'.
 • Extract<PageBlock, { type: K }> выдергивает из объединения PageBlock только тот объект, у которого поле type равно K.
 • ["props"] забирает тип поля props из этого объекта.
 • Результат: Если завтра вы добавите PricingBlockSchema в массив z.discriminatedUnion, все типы (PageBlock, BlockType, BlockPropsMap, BLOCK_COMPONENTS и экшены стора Zustand) обновятся автоматически по цепочке!
 */

export const DroppedBlockSchema = z.discriminatedUnion("type", [
  HeroBlockSchema.omit({ id: true }),
  CtaBlockSchema.omit({ id: true }),
]);

export type DroppedBlock = z.infer<typeof DroppedBlockSchema>;

export const BLOCK_PROPS_SCHEMAS: {
  [K in BlockType]: z.ZodType<BlockPropsMap[K]>;
} = {
  hero: HeroBlockSchema.shape.props,
  cta: CtaBlockSchema.shape.props,
};
