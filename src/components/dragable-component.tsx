import type React from "react"
import { useDraggable, DragOverlay } from "@dnd-kit/react"
import { type BlockPropsMap } from "@/types"

export const Dragable = <K extends keyof BlockPropsMap>({ children, type, props }: { children: React.ReactElement, type: K, props: BlockPropsMap[K] }) => {

  const { ref } = useDraggable({
    id: type,
    data: props,
  })

  return (
    <div className="border rounded-xl overflow-hidden cursor-pointer mb-4 relative hover:shadow-lg transition-shadow duration-150">
      <button ref={ref} className="absolute inset-0 cursor-pointer"></button>
      {children}
      <DragOverlay dropAnimation={null}>
        {children}
      </DragOverlay>
    </div>
  )
}
