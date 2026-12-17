import type  { BlockPropsMap, BlockType, PageBlock, DroppedBlock } from "@/types/"
import { create } from "zustand"

export interface BuilderState {
  blocks: PageBlock[]
  selectedBlockId: string | null

  // Экшены
  addBlock: (block: DroppedBlock) => void
  // moveBlock: (activeId: string, overId: string) => void;
  removeBlock: (id: string) => void
  // Строгая привязка типа блока к его пропсам
  updateBlockProps: <T extends BlockType>(
    id: string,
    type: T,
    newProps: BlockPropsMap[T]
  ) => void
  setSelectedBlockId: (id: string | null) => void
}

export const useBuilderStore = create<BuilderState>((set) => ({
  blocks: [],
  selectedBlockId: null,

  addBlock: (block) =>
    set((state) => {

      const newBlock = {
        ...block,
        id: crypto.randomUUID(),
      }

      const nextBlocks = [...state.blocks, newBlock]

      return { blocks: nextBlocks, selectedBlockId: newBlock.id }
    }),

  updateBlockProps: <T extends BlockType>(
    id: string,
    type: T,
    newProps: BlockPropsMap[T]
  ) =>
    set((state) => ({
      blocks: state.blocks.map((block) =>
        block.id === id && block.type === type
          ? ({ ...block, props: newProps } as Extract<PageBlock, { type: T }>)
          : block,

      ),
      selectedBlockId: null,
    })),

  setSelectedBlockId: (id) => set({ selectedBlockId: id }),
  //moveBlock: (activeId, overId) => { /* логика arrayMove */ },
  removeBlock: (id) => {
    set((state) => ({ blocks: state.blocks.filter((b) => b.id !== id) }))
  },
}))
