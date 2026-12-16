import type { JSX } from "react"
import { useDraggable, DragOverlay } from "@dnd-kit/react"

export const Dragable = ({ id, data, children }: { id: string, data: Record<string, string>, children: JSX.Element }) => {
  const { ref } = useDraggable({
    id,
    data,
  })

  return (
    <div className="border rounded-xl overflow-hidden cursor-pointer mb-4 relative">
      <button ref={ref} className="absolute inset-0 cursor-pointer"></button>
      {children}
      <DragOverlay dropAnimation={null}>
        {children}
      </DragOverlay>
    </div>
  )
}

export const Sidebar = ({ children }: { children: JSX.Element[] }) => {
  return (
    <div className="h-full w-full overflow-auto">
      <header className="p-6 flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
        <div>
          <p className="font-medium text-lg">Components collection</p>
          <p>This is the sidebar component.</p>
        </div>
      </header>
      <div className="px-6 pb-6">
        { children }
     </div>
    </div>
  )
}
