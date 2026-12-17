import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Form } from "@/components/form"
import type { JSX } from "react"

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
        {children}
        <Sheet>
          <SheetTrigger>
            <button className="mt-4 w-full rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
              Open Form
            </button>
          </SheetTrigger>
          <SheetContent className="w-full max-w-md p-6">
            {/*<Form />*/}
          </SheetContent>
        </Sheet>
     </div>
    </div>
  )
}
