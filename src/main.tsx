import { Profiler, StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "./index.css"
import App from "./App.tsx"
import { ThemeProvider } from "@/components/theme-provider.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <Profiler id="App" onRender={(id, phase, actualDuration) => {
        console.log({ id, phase, actualDuration });
      }}>
        <App />
      </Profiler>
    </ThemeProvider>
  </StrictMode>
)
