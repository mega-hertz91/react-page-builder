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
        { children }
     </div>
    </div>
  )
}
