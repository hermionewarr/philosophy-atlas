import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import App from "./App.tsx"
import { assertChallenges } from "./data/challenges.ts"
import { assertAtlas, philosopherById } from "./data/index.ts"
import "./styles/global.css"

assertAtlas()
assertChallenges(new Set(philosopherById.keys()))

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
