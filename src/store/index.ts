import type { BlockPropsMap, BlockType, PageBlock } from '@/types/';
import { create } from 'zustand';

interface BuilderState {
  blocks: PageBlock[];
  selectedBlockId: string | null;

  // Экшены
  addBlock: (type: BlockType, index?: number) => void;
  moveBlock: (activeId: string, overId: string) => void;
  removeBlock: (id: string) => void;
  // Строгая привязка типа блока к его пропсам
  updateBlockProps: <T extends BlockType>(
    id: string,
    props: Partial<BlockPropsMap[T]>
  ) => void;
}

// Реестр дефолтных значений (TS заставит заполнить все ключи из BlockPropsMap)
export const DEFAULT_BLOCK_PROPS: BlockPropsMap = {
  hero: {
    title: 'Заголовок Hero',
    subtitle: 'Подзаголовок',
    buttonText: 'Начать',
  },
  cta: {
    heading: 'Оставьте заявку',
    emailPlaceholder: 'email@example.com',
  },
};

export const useBuilderStore = create<BuilderState>((set) => ({
  blocks: [],
  selectedBlockId: null,

  addBlock: (type, index) =>
    set((state) => {
      const newBlock = {
        id: crypto.randomUUID(),
        type,
        props: { ...DEFAULT_BLOCK_PROPS[type] },
      } as PageBlock; // Безопасное приведение, так как тип и пропсы синхронизированы

      const nextBlocks = [...state.blocks];
      if (index !== undefined) {
        nextBlocks.splice(index, 0, newBlock);
      } else {
        nextBlocks.push(newBlock);
      }
      return { blocks: nextBlocks };
    }),

  updateBlockProps: (id, newProps) =>
    set((state) => ({
      blocks: state.blocks.map((block) =>
        block.id === id
          ? ({ ...block, props: { ...block.props, ...newProps } } as PageBlock)
          : block
      ),
    })),

  moveBlock: (activeId, overId) => { /* логика arrayMove */ },
  removeBlock: (id) =>
    set((state) => ({ blocks: state.blocks.filter((b) => b.id !== id) })),
}));
