import { useState } from "react";
import { useBuilderStore } from "@/store";
import { BLOCK_PROPS_SCHEMAS, type PageBlock } from "@/types";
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
import { Input } from "@/components/ui/input";

export const EditingSheet = () => {
  const selectedBlockId = useBuilderStore((state) => state.selectedBlockId);
  const setSelectedBlockId = useBuilderStore((state) => state.setSelectedBlockId);
  const updateBlockProps = useBuilderStore((state) => state.updateBlockProps);
  const blockData = useBuilderStore((state) =>
    state.blocks.find((b) => b.id === selectedBlockId)
  );

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>, block: PageBlock) => {
    e.preventDefault();
    setError(null);

    // 1. Собираем сырые данные с границы (HTML-форма -> unknown)
    const formData = new FormData(e.currentTarget);
    const rawValues = Object.fromEntries(formData.entries());

    // 2. Валидируем через Zod-схему конкретного блока
    const schema = BLOCK_PROPS_SCHEMAS[block.type];
    const result = schema.safeParse(rawValues);

    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Ошибка валидации");
      return;
    }

    // 3. Данные прошли таможню — обновляем стор и закрываем панель
    updateBlockProps(block.id, block.type, result.data);
    setSelectedBlockId(null);
  };

  return (
    <Sheet
      open={!!blockData}
      onOpenChange={(open) => {
        if (!open) {
          setError(null);
          setSelectedBlockId(null);
        }
      }}
    >
      <SheetContent>
        {blockData && (
          <form
            key={blockData.id}
            onSubmit={(e) => handleSubmit(e, blockData)}
            className="flex h-full flex-col justify-between"
          >
            <div>
              <SheetHeader>
                <SheetTitle>Редактирование: {blockData.type.toUpperCase()}</SheetTitle>
                <SheetDescription>ID: {blockData.id}</SheetDescription>
              </SheetHeader>

              {/* Сужаем Discriminated Union через switch — TS сам подскажет поля! */}
              <div className="space-y-4 p-6">
                {blockData.type === "hero" && (
                  <>
                    <Input name="title" defaultValue={blockData.props.title} placeholder="Заголовок" />
                    <Input name="subtitle" defaultValue={blockData.props.subtitle} placeholder="Подзаголовок" />
                    <Input name="buttonText" defaultValue={blockData.props.buttonText} placeholder="Текст кнопки" />
                  </>
                )}

                {blockData.type === "cta" && (
                  <>
                    <Input name="title" defaultValue={blockData.props.title} placeholder="Заголовок" />
                    <Input name="description" defaultValue={blockData.props.description} placeholder="Описание" />
                  </>
                )}

                {error && <p className="text-sm text-red-500">{error}</p>}
              </div>
            </div>

            <SheetFooter>
              <Button type="submit" className="cursor-pointer">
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
          </form>
        )}
      </SheetContent>
    </Sheet>
  );
};
