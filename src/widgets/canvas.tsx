import type { BlockPropsMap } from "@/types"
import { useState } from "react"
import { useDroppable } from "@dnd-kit/react"
import { useBuilderStore } from "@/store"
import { Hero } from "@/components/hero"
import { Cta } from "@/components/cta"
import { cn } from "cn"
import { GroupButtonActions } from "@/components/group-button-actions"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"

export const Canvas = ({ id }: { id: string }) => {
  const [currentEdit, setCurrentEdit] = useState<string | null>(null)
  const blocks = useBuilderStore((state) => state.blocks)
  const removeBlock = useBuilderStore((state) => state.removeBlock)
  const updateBlockProps = useBuilderStore((state) => state.updateBlockProps)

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
        className={cn(
          "h-full w-full space-y-8 rounded-xl border bg-[repeating-linear-gradient(315deg,currentColor_0,currentColor_1px,transparent_0,transparent_50%)] bg-size-[8px_8px] bg-top-left text-gray-200 transition-colors duration-150",
          {
            "border-blue-500 bg-blue-50": isDropTarget,
            "border-gray-300 bg-gray-50": !isDropTarget,
          }
        )}
      >
        {blocks.map((block) => {
          switch (block.type) {
            case "hero": {
              const props: BlockPropsMap["hero"] = block.props
              return (
                <GroupButtonActions
                  key={block.id}
                  remove={() => removeBlock(block.id)}
                  update={() => setCurrentEdit(block.id)}
                >
                  <Hero {...props} />
                </GroupButtonActions>
              )
            }
            case "cta": {
              const props: BlockPropsMap["cta"] = block.props
              return (
                <GroupButtonActions
                  key={block.id}
                  remove={() => removeBlock(block.id)}
                  update={() => setCurrentEdit(block.id)}
                >
                  <Cta {...props} />
                </GroupButtonActions>
              )
            }
            default:
              return null
          }
        })}
      </div>
      <Sheet open={currentEdit !== null} onOpenChange={(open) => !open && setCurrentEdit(null)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Edit profile</SheetTitle>
            <SheetDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </SheetDescription>
          </SheetHeader>

          <SheetFooter>
            <Button type="submit">Save changes</Button>
            <SheetClose render={<Button variant="outline">Close</Button>} />
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  )
}
