import type { BlockPropsMap } from "@/types"
import { useDroppable } from "@dnd-kit/react"
import { useBuilderStore } from "@/store"
import { Hero } from "@/components/hero"
import { Cta } from "@/components/cta"
import { cn } from "cn"

export const Canvas = ({ id }: { id: string }) => {
  const blocks = useBuilderStore((state) => state.blocks)
  const { ref, isDropTarget } = useDroppable({
    id,
  })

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
        className={cn("h-full w-full rounded-xl border bg-[repeating-linear-gradient(315deg,currentColor_0,currentColor_1px,transparent_0,transparent_50%)] bg-size-[8px_8px] bg-top-left text-gray-200 space-y-8 transition-colors duration-150", {
          "border-blue-500 bg-blue-50": isDropTarget,
          "border-gray-300 bg-gray-50": !isDropTarget,
        })}
      >
        {blocks.map((block) => {
          switch (block.type) {
            case "hero": {
              const props: BlockPropsMap["hero"] = block.props
              return <Hero key={block.id} {...props} />
            }
            case "cta": {
              const props: BlockPropsMap["cta"] = block.props
              return <Cta key={block.id} {...props} />
            }
            default:
              return null
          }
        })}
      </div>
    </div>
  )
}
