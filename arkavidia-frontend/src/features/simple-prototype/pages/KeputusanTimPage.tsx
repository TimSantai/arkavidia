import { useMemo, useState } from "react"
import { useNavigate } from "react-router"
import { Check, ChevronDown, Search } from "lucide-react"
import { usePrototypeStore, type DecisionStatus } from "../prototypeContext"

type FilterTab = "Semua" | "Disepakati" | "Menunggu"
type TimeSlice = "Hari ini" | "10 Nov" | "5 Nov"

function statusDotClass(status: DecisionStatus): string {
  if (status === "Disepakati") return "bg-[#16A34A]"
  if (status === "Menunggu persetujuan") return "bg-[#D97706]"
  return "bg-[#9CA3AF]"
}

function statusTextClass(status: DecisionStatus): string {
  if (status === "Disepakati") return "text-[#15803D]"
  if (status === "Menunggu persetujuan") return "text-[#B45309]"
  return "text-[#6B7280]"
}

export function KeputusanTimPage() {
  const navigate = useNavigate()
  const {
    decisions,
    selectedDecisionId,
    setSelectedDecisionId,
    approveDecisionById,
    setDraftTeamInput,
  } = usePrototypeStore()

  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState<FilterTab>("Semua")
  const [timeSlice, setTimeSlice] = useState<TimeSlice>("Hari ini")

  const filteredDecisions = useMemo(() => {
    const maxOrder = timeSlice === "5 Nov" ? 2 : timeSlice === "10 Nov" ? 3 : 99
    return decisions.filter((item) => {
      if (item.asOfOrder > maxOrder) return false
      if (activeTab === "Disepakati" && item.status !== "Disepakati") return false
      if (activeTab === "Menunggu" && item.status !== "Menunggu persetujuan") return false
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        return (
          item.title.toLowerCase().includes(q) ||
          item.why.toLowerCase().includes(q) ||
          item.authorName.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [decisions, activeTab, timeSlice, searchQuery])

  const selectedDecision =
    filteredDecisions.find((d) => d.id === selectedDecisionId) ?? filteredDecisions[0]

  return (
    <div className="flex h-full min-h-0 flex-col bg-white">
      {/* Header & Toolbar */}
      <header className="shrink-0 border-b border-[#E5E7EB] px-6 pt-5 pb-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-[22px] font-bold tracking-tight text-[#111827]">
            Keputusan Tim
          </h1>

          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#6B7280]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari keputusan"
              aria-label="Cari keputusan"
              className="w-full rounded-lg bg-[#F3F4F6] py-1.5 pr-3 pl-9 text-base sm:text-sm text-[#111827] placeholder:text-[#6B7280] border border-transparent focus:border-[#D1D5DB] focus:bg-white focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
          {/* Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Filter status keputusan"
            className="inline-flex items-center gap-0.5 rounded-lg bg-[#F3F4F6] p-1"
          >
            {(["Semua", "Disepakati", "Menunggu"] as const).map((tab) => {
              const selected = activeTab === tab
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab)}
                  className={[
                    "rounded-md px-3 py-1 text-xs transition-colors",
                    selected
                      ? "bg-white font-semibold text-[#111827] shadow-xs"
                      : "font-medium text-[#4B5563] hover:text-[#111827]",
                  ].join(" ")}
                >
                  {tab}
                </button>
              )
            })}
          </div>

          {/* Snapshot Filter */}
          <div className="flex items-center gap-2">
            <label htmlFor="time-slice-select" className="text-xs text-[#6B7280]">
              Tampilkan per
            </label>
            <div className="relative">
              <select
                id="time-slice-select"
                value={timeSlice}
                onChange={(e) => setTimeSlice(e.target.value as TimeSlice)}
                className="appearance-none rounded-lg border border-[#E5E7EB] bg-white py-1 pr-7 pl-2.5 text-xs font-medium text-[#111827] focus:border-[#1D6CF2] focus:outline-none"
              >
                <option value="Hari ini">Hari ini</option>
                <option value="10 Nov">10 Nov</option>
                <option value="5 Nov">5 Nov</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-2 size-3.5 -translate-y-1/2 text-[#6B7280]"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Master-Detail Split */}
      <div className="flex min-h-0 flex-1 flex-col md:flex-row overflow-hidden">
        {/* Left List */}
        <div className="w-full md:w-[340px] lg:w-[370px] shrink-0 overflow-y-auto border-b md:border-b-0 md:border-r border-[#E5E7EB] divide-y divide-[#F3F4F6]">
          {filteredDecisions.length === 0 ? (
            <div className="p-6 text-center text-sm text-[#6B7280]">
              Tidak ada keputusan yang cocok.
            </div>
          ) : (
            filteredDecisions.map((item) => {
              const isSelected = selectedDecision?.id === item.id
              const isSuperseded = item.status === "Diganti"
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedDecisionId(item.id)}
                  className={[
                    "block w-full px-5 py-4 text-left transition-colors",
                    isSelected ? "bg-[#EEF4FF]" : "bg-white hover:bg-[#F9FAFB]",
                  ].join(" ")}
                >
                  <p
                    className={[
                      "text-[13px] font-medium leading-snug",
                      isSuperseded ? "text-[#9CA3AF]" : "text-[#111827]",
                    ].join(" ")}
                  >
                    {item.title}
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#6B7280]">
                    <span
                      className={`inline-block size-2 rounded-full ${statusDotClass(item.status)}`}
                      aria-hidden="true"
                    />
                    <span>{item.status}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.authorShort}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.dateShort}</span>
                  </p>
                </button>
              )
            })
          )}
        </div>

        {/* Right Detail Panel */}
        <div className="flex-1 overflow-y-auto px-6 py-6 md:px-10 md:py-8">
          {selectedDecision ? (
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-medium">
                <span
                  className={`inline-block size-2 rounded-full ${statusDotClass(selectedDecision.status)}`}
                  aria-hidden="true"
                />
                <span className={statusTextClass(selectedDecision.status)}>
                  {selectedDecision.status} {selectedDecision.dateFull}
                </span>
              </div>

              <h2 className="mt-2.5 text-[22px] font-bold leading-snug text-[#111827]">
                {selectedDecision.title}
              </h2>

              <div className="mt-4 flex items-center gap-2.5">
                <span className="inline-flex size-6 items-center justify-center rounded-full bg-[#E5E7EB] text-xs font-semibold text-[#374151]">
                  {selectedDecision.authorInitial}
                </span>
                <span className="text-[13px] text-[#4B5563]">
                  Diusulkan oleh {selectedDecision.authorName}
                </span>
              </div>

              {/* Kenapa */}
              <section className="mt-7">
                <h3 className="text-xs font-medium text-[#6B7280]">Kenapa</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#111827]">
                  {selectedDecision.why}
                </p>
              </section>

              {/* Pilihan lain yang dipertimbangkan */}
              <section className="mt-6">
                <h3 className="text-xs font-medium text-[#6B7280]">
                  Pilihan lain yang dipertimbangkan
                </h3>
                <div className="mt-2 space-y-3.5">
                  {selectedDecision.alternatives.map((alt) => (
                    <div key={alt.title}>
                      <p className="text-sm font-semibold text-[#111827]">{alt.title}</p>
                      <p className="mt-0.5 text-[13px] text-[#6B7280]">{alt.reason}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Riwayat */}
              <section className="mt-6">
                <h3 className="text-xs font-medium text-[#6B7280]">Riwayat</h3>
                <ul className="mt-2 space-y-1 text-[13px] text-[#4B5563]">
                  {selectedDecision.history.map((entry) => (
                    <li key={entry}>{entry}</li>
                  ))}
                </ul>
              </section>

              {/* Actions */}
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => navigate("/check")}
                  className="rounded-lg bg-[#1D6CF2] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#1558D6]"
                >
                  Cek pemahamanku
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDraftTeamInput(
                      `@${selectedDecision.authorShort} mau tanya soal keputusan "${selectedDecision.title}": `,
                    )
                    navigate("/chat")
                  }}
                  className="rounded-lg bg-[#F3F4F6] px-4 py-2 text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#E5E7EB]"
                >
                  Tanya {selectedDecision.authorShort}
                </button>
                {selectedDecision.status === "Menunggu persetujuan" && (
                  <button
                    type="button"
                    onClick={() => approveDecisionById(selectedDecision.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#16A34A]/30 bg-[#F0FDF4] px-3.5 py-2 text-[13px] font-medium text-[#15803D] transition-colors hover:bg-[#DCFCE7]"
                  >
                    <Check className="size-3.5" aria-hidden="true" />
                    Setujui sekarang
                  </button>
                )}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
