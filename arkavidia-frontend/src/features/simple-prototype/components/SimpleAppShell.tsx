import { useEffect, useState } from "react"
import { Outlet } from "react-router"
import { Menu, X } from "lucide-react"
import { usePrototypeStore } from "../prototypeContext"
import { SimpleSidebar } from "./SimpleSidebar"

export function SimpleAppShell() {
  const { projectName } = usePrototypeStore()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (!mobileMenuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [mobileMenuOpen])

  return (
    <div className="flex h-screen h-dvh overflow-hidden bg-[#F4F5F7] text-[#111827]">
      <SimpleSidebar />

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
        >
          <button
            type="button"
            aria-label="Tutup menu latar belakang"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/30"
          />
          <div className="relative z-10 flex h-full w-64 flex-col bg-[#F4F5F7] shadow-xl">
            <div className="flex items-center justify-between border-b border-[#E5E7EB] px-4 py-3">
              <span className="text-sm font-semibold text-[#111827]">Menu</span>
              <button
                type="button"
                aria-label="Tutup menu"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-1.5 text-[#4B5563] transition-colors hover:bg-[#E5E7EB]"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <SimpleSidebar isMobile onNavigate={() => setMobileMenuOpen(false)} />
            </div>
          </div>
        </div>
      )}

      {/* Main Content Card */}
      <div className="flex min-w-0 flex-1 flex-col p-0 sm:p-2 lg:pl-0">
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden bg-white sm:rounded-2xl sm:border sm:border-[#E5E7EB]">
          {/* Mobile Bar */}
          <div className="flex items-center justify-between border-b border-[#E5E7EB] px-4 py-2.5 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka menu navigasi"
              className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium text-[#111827] transition-colors hover:bg-[#F3F4F6]"
            >
              <Menu className="size-4" aria-hidden="true" />
              <span>{projectName}</span>
            </button>
          </div>

          <main className="flex min-h-0 flex-1 flex-col overflow-hidden">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
