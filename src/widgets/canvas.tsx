import { cn } from "cn"
import { useDroppable } from "@dnd-kit/react"
import { useBuilderStore } from "@/store"
import { useShallow } from "zustand/react/shallow"

import { BlockItem } from "@/components/block-item"
import { EditingSheet } from "@/components/editing-sheet"

export const Canvas = ({ id }: { id: string }) => {
  const blocksIds = useBuilderStore(
    useShallow((state) => state.blocks.map((b) => b.id))
  )

  const { ref, isDropTarget } = useDroppable({
    id,
  })

  console.log("Canvas render")

  return (
    <div className="flex h-full w-full flex-col items-stretch gap-4 overflow-auto p-6">
      <header className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
        <div>
          <p className="text-lg font-medium">Page builder</p>
          <p>This is the dashboard component.</p>
        </div>
      </header>
      {/** Drag and Drop components */}
      <div
        ref={ref}
        className={cn(
          "h-full w-full space-y-8 rounded-xl border bg-[repeating-linear-gradient(315deg,currentColor_0,currentColor_1px,transparent_0,transparent_50%)] bg-size-[8px_8px] bg-top-left text-gray-200 transition-colors duration-150",
          {
            "border-blue-500 bg-blue-50": isDropTarget,
            "border-gray-300 bg-gray-50": !isDropTarget,
          }
        )}
      >
        {blocksIds.map((id) => (
          <BlockItem key={id} id={id} />
        ))}
      </div>
      <EditingSheet />
    </div>
  )
}
