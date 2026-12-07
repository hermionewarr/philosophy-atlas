import { BrowserRouter, Route, Routes } from "react-router-dom"
import { AtlasShell } from "./components/AtlasShell.tsx"
import { AtlasProvider } from "./state/AtlasProvider.tsx"
import { AboutView } from "./views/AboutView.tsx"
import { ListView } from "./views/ListView.tsx"
import { MapView } from "./views/MapView.tsx"
import { SchoolsView } from "./views/SchoolsView.tsx"
import { TimelineView } from "./views/TimelineView.tsx"

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <AtlasProvider>
        <Routes>
          <Route element={<AtlasShell />}>
            <Route index element={<MapView />} />
            <Route path="timeline" element={<TimelineView />} />
            <Route path="list" element={<ListView />} />
            <Route path="schools" element={<SchoolsView />} />
            <Route path="about" element={<AboutView />} />
          </Route>
        </Routes>
      </AtlasProvider>
    </BrowserRouter>
  )
}
