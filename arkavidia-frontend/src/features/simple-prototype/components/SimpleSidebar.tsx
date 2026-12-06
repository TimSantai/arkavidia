import { useState } from "react"
import { NavLink } from "react-router"
import {
  ChevronsUpDown,
  Lightbulb,
  ListChecks,
  Lock,
  MessageSquare,
  RotateCcw,
  Settings,
  Users,
  X,
} from "lucide-react"
import { usePrototypeStore } from "../prototypeContext"

interface SimpleSidebarProps {
  readonly isMobile?: boolean
  readonly onNavigate?: () => void
}

interface NavItemConfig {
  readonly to: string
  readonly label: string
  readonly icon: typeof MessageSquare
  readonly badge?: number
}

export function SimpleSidebar({ isMobile = false, onNavigate }: SimpleSidebarProps) {
  const {
    projectName,
    teamLabel,
    currentUser,
    chatUnreadCount,
    pendingDecisionsCount,
    checkPendingCount,
    resetPrototype,
  } = usePrototypeStore()
  const [teamMenuOpen, setTeamMenuOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)

  const teamNav: readonly NavItemConfig[] = [
    { to: "/chat", label: "Obrolan Tim", icon: MessageSquare, badge: chatUnreadCount },
    {
      to: "/decisions",
      label: "Keputusan Tim",
      icon: ListChecks,
      badge: pendingDecisionsCount > 0 ? pendingDecisionsCount : undefined,
    },
    { to: "/understanding", label: "Pemahaman Tim", icon: Users },
  ]

  const personalNav: readonly NavItemConfig[] = [
    { to: "/check", label: "Cek Pemahaman", icon: Lightbulb, badge: checkPendingCount },
    { to: "/private", label: "Catatan Pribadi", icon: Lock },
  ]

  return (
    <aside
      aria-label="Navigasi utama"
      className={
        isMobile
          ? "flex h-full w-full flex-col justify-between bg-[#F4F5F7] px-3 py-4"
          : "hidden lg:flex h-full w-[240px] shrink-0 flex-col justify-between bg-[#F4F5F7] px-3 py-4"
      }
    >
      <div className="space-y-4">
        {/* Brand */}
        <div className="flex items-center gap-2.5 px-2 pt-0.5">
          <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#1D6CF2] text-sm font-bold text-white">
            B
          </div>
          <span className="text-[15px] font-semibold tracking-tight text-[#111827]">
            Bersama
          </span>
        </div>

        {/* Workspace Switcher */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setTeamMenuOpen((prev) => !prev)}
            aria-expanded={teamMenuOpen}
            className="flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition-colors duration-150 hover:bg-[#EAECEF]"
          >
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold text-[#111827]">
                {projectName}
              </p>
              <p className="truncate text-xs text-[#6B7280]">{teamLabel}</p>
            </div>
            <ChevronsUpDown className="size-4 shrink-0 text-[#6B7280]" aria-hidden="true" />
          </button>

          {teamMenuOpen && (
            <div className="mt-1 rounded-xl border border-[#E5E7EB] bg-white p-2.5 shadow-sm">
              <p className="text-xs font-medium text-[#6B7280]">Tim aktif</p>
              <p className="mt-1 text-[13px] font-semibold text-[#111827]">{projectName}</p>
              <p className="text-xs text-[#4B5563]">4 dari 8 anggota online</p>
            </div>
          )}
        </div>

        {/* Nav Section: Tim */}
        <nav className="space-y-5 pt-1" aria-label="Menu proyek">
          <div>
            <p className="px-2.5 pb-1.5 text-xs font-medium text-[#6B7280]">Tim</p>
            <ul className="space-y-1">
              {teamNav.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      onClick={onNavigate}
                      className={({ isActive }) =>
                        [
                          "flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-[13px] transition-colors duration-150",
                          isActive
                            ? "bg-white font-semibold text-[#111827] border border-[#E5E7EB] shadow-xs"
                            : "font-medium text-[#374151] border border-transparent hover:bg-[#EAECEF]",
                        ].join(" ")
                      }
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <Icon className="size-4 shrink-0 text-[#1D6CF2]" aria-hidden="true" />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {typeof item.badge === "number" && (
                        <span className="inline-flex min-w-5 items-center justify-center rounded-md bg-[#E5E7EB] px-1.5 py-0.5 text-xs font-medium text-[#374151] tabular-nums">
                          {item.badge}
                        </span>
                      )}
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Nav Section: Untukmu */}
          <div>
            <p className="px-2.5 pb-1.5 text-xs font-medium text-[#6B7280]">Untukmu</p>
            <ul className="space-y-1">
              {personalNav.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      onClick={onNavigate}
                      className={({ isActive }) =>
                        [
                          "flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-[13px] transition-colors duration-150",
                          isActive
                            ? "bg-white font-semibold text-[#111827] border border-[#E5E7EB] shadow-xs"
                            : "font-medium text-[#374151] border border-transparent hover:bg-[#EAECEF]",
                        ].join(" ")
                      }
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <Icon className="size-4 shrink-0 text-[#1D6CF2]" aria-hidden="true" />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {typeof item.badge === "number" && (
                        <span className="inline-flex min-w-5 items-center justify-center rounded-md bg-[#E5E7EB] px-1.5 py-0.5 text-xs font-medium text-[#374151] tabular-nums">
                          {item.badge}
                        </span>
                      )}
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </div>
        </nav>
      </div>

      {/* Footer User & Settings */}
      <div className="relative pt-3">
        {settingsOpen && (
          <div
            role="dialog"
            aria-label="Pengaturan prototipe"
            className="mb-2 rounded-xl border border-[#E5E7EB] bg-white p-3 shadow-md"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-[#111827]">Pengaturan</p>
              <button
                type="button"
                aria-label="Tutup pengaturan"
                onClick={() => setSettingsOpen(false)}
                className="rounded-md p-1 text-[#6B7280] transition-colors hover:bg-[#F3F4F6] hover:text-[#111827]"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-1.5 text-xs text-[#6B7280]">
              Prototipe interaktif 5 menu inti Bersama.
            </p>
            <button
              type="button"
              onClick={() => {
                resetPrototype()
                setSettingsOpen(false)
              }}
              className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#F3F4F6] px-2.5 py-1.5 text-xs font-medium text-[#111827] transition-colors hover:bg-[#E5E7EB]"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Reset data demo
            </button>
          </div>
        )}

        <div className="flex items-center justify-between gap-2 px-2 py-1.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#E5E7EB] text-xs font-semibold text-[#374151]">
              {currentUser.initial}
            </div>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-medium text-[#111827]">
                {currentUser.name}
              </p>
              <span className="mt-0.5 inline-block rounded bg-[#E5E7EB] px-1.5 py-0.5 text-xs font-medium text-[#4B5563]">
                {currentUser.plan}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSettingsOpen((prev) => !prev)}
            title="Pengaturan"
            aria-label="Pengaturan"
            className="rounded-lg p-1.5 text-[#4B5563] transition-colors duration-150 hover:bg-[#E5E7EB] hover:text-[#111827]"
          >
            <Settings className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  )
}
