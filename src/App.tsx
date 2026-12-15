import type { DragEndEvent } from '@dnd-kit/react';
import { DragDropProvider } from '@dnd-kit/react';
import { Canvas, Sidebar } from "./widgets"
import { Dragable } from './widgets';
import { useBuilderStore } from './store';
import { Hero } from './components/hero';
import { Cta } from './components/cta';
import { BlockThumbnail } from './components/block-thumbnail';

type DraggedItem = {
  title: string;
  description: string;
};

export function App() {
  const addBlock = useBuilderStore((state) => state.addBlock);

  return (
    <main className="w-full h-svh bg-background grid grid-cols-12 place-content-stretch">
      <h1 className="sr-only">Page builder</h1>
      <DragDropProvider onDragEnd={(e: DragEndEvent) => {
        if (e?.canceled) return

        const active = e.operation.target?.id as string;

        if (active !== 'canvas') return

        const droppedItemId = e?.operation.source?.id as string;
        const droppedItem = e?.operation.source?.data as DraggedItem;
        if (droppedItem && droppedItemId) {
          addBlock(droppedItemId) // Добавляем блок типа 'hero' при успешном дропе
        }
      }}>
        <aside className="col-span-3 border-r">
          <Sidebar>
            <Dragable id="hero" data={{ title: 'Hero', description: 'A hero section with title, subtitle, and button' }}>
              <BlockThumbnail>
                <Hero title="Hero Title" subtitle="Hero Subtitle" buttonText="Click Me" />
              </BlockThumbnail>
            </Dragable>
            <Dragable id="cta" data={{ title: 'CTA', description: 'A call-to-action section with heading and email input' }}>
              <BlockThumbnail>
                <Cta heading="CTA Heading" emailPlaceholder="Enter your email" />
              </BlockThumbnail>
            </Dragable>
          </Sidebar>
        </aside>
        <section className="col-span-9">
          <h2 className="sr-only">My dashboard</h2>
          <Canvas id="canvas" />
        </section>
      </DragDropProvider>
    </main>
  )
}

export default App
