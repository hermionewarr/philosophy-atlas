import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import App from "./App.tsx"
import { assertAtlas } from "./data/index.ts"
import { assertLayout } from "./lib/layout.ts"
import "./styles/global.css"

assertAtlas()
assertLayout()

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
