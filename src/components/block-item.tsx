import { memo } from "react"
import { type BlockPropsMap } from "@/types"
import { BLOCK_COMPONENTS } from "@/types/schema"
import { GroupButtonActions } from "@/components/group-button-actions"
import { useBuilderStore } from "@/store"

const renderBlock = <K extends keyof BlockPropsMap>(block: {
  id: string
  type: K
  props: BlockPropsMap[K]
}) => {
  const Component = BLOCK_COMPONENTS[block.type] as React.ComponentType<
    BlockPropsMap[K]
  >

  return <Component {...block.props} />
}



export const BlockItem = memo(({ id }: { id: string }) => {
  const block = useBuilderStore(
   (state) => state.blocks.find((b) => b.id === id)
  )
  const removeBlock = useBuilderStore((state) => state.removeBlock)
  const setSelectedBlockId = useBuilderStore((state) => state.setSelectedBlockId)

  if (!block) return null

  return (
    <div className="w-full">
      <GroupButtonActions
        key={block.id}
        remove={() => removeBlock(block.id)}
        update={() => setSelectedBlockId(block.id)}
      >
        {renderBlock(block)}
      </GroupButtonActions>
    </div>
  )
})
