import { BrowserRouter, Navigate, Route, Routes } from "react-router"
import { ThemeProvider } from "@/components/theme/ThemeProvider"
import { SimpleAppShell } from "@/features/simple-prototype/components/SimpleAppShell"
import { CatatanPribadiPage } from "@/features/simple-prototype/pages/CatatanPribadiPage"
import { CekPemahamanPage } from "@/features/simple-prototype/pages/CekPemahamanPage"
import { KeputusanTimPage } from "@/features/simple-prototype/pages/KeputusanTimPage"
import { ObrolanTimPage } from "@/features/simple-prototype/pages/ObrolanTimPage"
import { PemahamanTimPage } from "@/features/simple-prototype/pages/PemahamanTimPage"
import { PrototypeProvider } from "@/features/simple-prototype/prototypeStore"

export default function App() {
  return (
    <ThemeProvider>
      <PrototypeProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<SimpleAppShell />}>
              <Route path="/" element={<Navigate to="/chat" replace />} />
              <Route path="/chat" element={<ObrolanTimPage />} />
              <Route path="/decisions" element={<KeputusanTimPage />} />
              <Route path="/understanding" element={<PemahamanTimPage />} />
              <Route path="/check" element={<CekPemahamanPage />} />
              <Route path="/private" element={<CatatanPribadiPage />} />
              <Route path="*" element={<Navigate to="/chat" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </PrototypeProvider>
    </ThemeProvider>
  )
}
