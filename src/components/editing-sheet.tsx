import { useBuilderStore } from "@/store";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/form";

const id = "editing-sheet-form";

export const EditingSheet = () => {
  const selectedBlockId = useBuilderStore((state) => state.selectedBlockId);
  const setSelectedBlockId = useBuilderStore((state) => state.setSelectedBlockId);
  const selectedBlock = useBuilderStore((state) => state.blocks.find((block) => block.id === selectedBlockId));
  const updateBlockProps = useBuilderStore((state) => state.updateBlockProps);

  return (
    <Sheet
      open={!!selectedBlockId}
      onOpenChange={(open) => {
        if (!open) {
          setSelectedBlockId(null);
        }
      }}
    >
      <SheetContent>
        {selectedBlockId && selectedBlock && (
          <>
            <SheetHeader>
              <SheetTitle>Редактирование блока</SheetTitle>
              <SheetDescription>ID: {selectedBlockId}</SheetDescription>
            </SheetHeader>
            <div className="p-6">
              <Form block={selectedBlock} id={id} onSubmitForm={(data) => {
                updateBlockProps(selectedBlockId, selectedBlock.type, data)
              }} />
            </div>
            <SheetFooter>
              <Button type="submit" className="cursor-pointer" form={id}>
                Save changes
              </Button>
              <SheetClose
                render={
                  <Button type="button" variant="outline" className="cursor-pointer">
                    Close
                  </Button>
                }
              />
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
};
