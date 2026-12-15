import type { JSX } from "react"
import { useDraggable } from "@dnd-kit/react"

export const Dragable = ({ id, data, children }: { id: string, data: Record<string, string>, children: JSX.Element }) => {
  const { ref } = useDraggable({
    id,
    data,
  })

  return (
    <div ref={ref} className="border rounded-xl overflow-hidden cursor-pointer mb-4">
      { children }
    </div>
  )
}

export const Sidebar = ({ children }: { children: JSX.Element[] }) => {
  return (
    <div className="p-6 h-full w-full overflow-auto">
      <header className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
        <div>
          <p className="font-medium text-lg">Components collection</p>
          <p>This is the sidebar component.</p>
        </div>
      </header>
     { children }
    </div>
  )
}
