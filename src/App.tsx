import type { DragEndEvent } from "@dnd-kit/react"
import { DroppedBlockSchema } from "@/types/schema"
import { DragDropProvider } from "@dnd-kit/react"
import { useBuilderStore } from "./store"

import { Dragable } from "@/components/dragable-component"
import { Hero, Cta, Testimonial } from "@/components/blocks/"
import { BlockThumbnail } from "@/components/block-thumbnail"
import { Canvas, Sidebar } from "./widgets"

export function App() {
  const addBlock = useBuilderStore((state) => state.addBlock)

  return (
    <main className="grid h-svh w-full grid-cols-12 place-content-stretch bg-background">
      <h1 className="sr-only">Page builder</h1>
      <DragDropProvider
        onDragEnd={(e: DragEndEvent) => {
          if (e?.canceled) return

          const active = e.operation.target?.id as string

          if (active !== "canvas") return

          const result = DroppedBlockSchema.safeParse({
            type: e?.operation.source?.id,
            props: e?.operation.source?.data,
          })

          if (!result.success) return

          addBlock(result.data)
        }}
      >
        <aside className="col-span-2 border-r">
          <Sidebar>
            <Dragable
              type="hero"
              props={{
                title: "Build and scale up your startup with the best tools",
                subtitle:
                  "Sed ut perspiciatis unde omnis iste natus voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae.",
                buttonText: "Click Me",
              }}
            >
              <BlockThumbnail>
                <Hero
                  title="Build the future with us"
                  subtitle="Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident."
                  buttonText="Get started"
                />
              </BlockThumbnail>
            </Dragable>
            <Dragable
              type="cta"
              props={{
                title: "Build the future with us",
                description:
                  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proidentt",
              }}
            >
              <BlockThumbnail>
                <Cta title="CTA Heading" description="Enter your email" />
              </BlockThumbnail>
            </Dragable>
            <Dragable
              type="testimonial"
              props={{
                title: "Build the future with us",
                description:
                  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proidentt",
                avatar: "https://api.uifaces.co/our-content/donated/xZ4wg2Xj.jpg",
                name: "John Doe",
                position: "CEO, Company",
              }}
            >
              <BlockThumbnail>
                <Testimonial title="Build the future with us" description="Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proidentt" avatar="https://api.uifaces.co/our-content/donated/xZ4wg2Xj.jpg" name="John Doe" position="CEO, Company" />
              </BlockThumbnail>
            </Dragable>
          </Sidebar>
        </aside>
        <section className="col-span-10">
          <h2 className="sr-only">My dashboard</h2>
          <Canvas id="canvas" />
        </section>
      </DragDropProvider>
    </main>
  )
}

export default App
