/**
 * ==================================================================================
 * Block collection types
 * ===================================================================================
 */

// 1. Описываем пропсы каждого конкретного блока
export interface HeroProps {
  title: string;
  subtitle: string;
  buttonText: string;
}

export interface CtaProps {
  title: string;
  description: string;
}

// 2. Единая карта всех блоков (Single Source of Truth)
export interface BlockPropsMap {
  hero: HeroProps;
  cta: CtaProps;
}

// 3. Автоматически выводим доступные типы ('hero' | 'cta')
export type BlockType = keyof BlockPropsMap;

// 4. Генерируем Discriminated Union для конкретного экземпляра блока
export type PageBlock = {
  [K in BlockType]: {
    id: string;
    type: K;
    props: BlockPropsMap[K];
  };
}[BlockType];

// Утилита для типизации конкретного блока внутри его компонента (например, BlockInstance<'hero'>)
export type BlockInstance<T extends BlockType> = Extract<PageBlock, { type: T }>;
