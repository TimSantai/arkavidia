import { useState } from "react"
import { AlertTriangle, Check, Lock, Users, X } from "lucide-react"
import { usePrototypeStore } from "../prototypeContext"

export function PemahamanTimPage() {
  const {
    understandingAreas,
    sharedSessionScheduled,
    scheduleSharingSession,
  } = usePrototypeStore()
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedSlot, setSelectedSlot] = useState("Hari ini · 16.00 (10 menit)")

  const singleOwnerAreas = understandingAreas.filter((a) => a.status === "Perlu cadangan")

  return (
    <div className="flex h-full min-h-0 flex-col overflow-y-auto bg-white">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-3 px-6 py-5">
        <h1 className="text-[22px] font-bold tracking-tight text-[#111827]">
          Pemahaman Tim
        </h1>
        <p className="inline-flex items-center gap-1.5 text-xs text-[#6B7280]">
          <Lock className="size-3.5 text-[#6B7280]" aria-hidden="true" />
          <span>Skormu hanya terlihat olehmu</span>
        </p>
      </header>

      <div className="space-y-5 px-6 pb-8">
        {/* Amber Silo Warning Banner */}
        <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#FDE68A]/70 bg-[#FEF8EC] px-5 py-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <AlertTriangle
              className="mt-0.5 size-5 shrink-0 text-[#D97706]"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-[#92400E]">
                {singleOwnerAreas.length} bagian proyek baru dipahami satu orang
              </p>
              <p className="mt-0.5 text-xs text-[#78350F]">
                Kalau orang itu berhalangan, tim belum punya cadangan. Satu sesi berbagi 10 menit sudah cukup untuk memulai.
              </p>
            </div>
          </div>

          {sharedSessionScheduled ? (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#DCFCE7] px-3.5 py-2 text-xs font-semibold text-[#15803D]">
              <Check className="size-3.5" aria-hidden="true" />
              Sesi 10 menit terjadwal
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="shrink-0 rounded-lg bg-[#1D6CF2] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#1558D6]"
            >
              Jadwalkan sesi berbagi
            </button>
          )}
        </div>

        {/* 4-Column Understanding Table */}
        <div className="overflow-x-auto rounded-xl border border-[#E5E7EB] bg-white">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E5E7EB] text-xs font-medium text-[#6B7280]">
                <th className="px-5 py-3.5 font-medium">Bagian proyek</th>
                <th className="px-5 py-3.5 font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <Lock className="size-3.5" aria-hidden="true" />
                    <span>Pemahamanmu</span>
                  </span>
                </th>
                <th className="px-5 py-3.5 font-medium">Bisa membantu</th>
                <th className="px-5 py-3.5 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6]">
              {understandingAreas.map((area) => {
                const isSafe = area.status === "Aman"
                return (
                  <tr key={area.id} className="align-middle">
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-[#111827]">{area.name}</p>
                      <p className="mt-0.5 text-xs text-[#6B7280]">{area.description}</p>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-2 w-24 overflow-hidden rounded-full bg-[#E5E7EB]">
                          <div
                            className={`h-full rounded-full ${isSafe ? "bg-[#16A34A]" : "bg-[#D97706]"}`}
                            style={{ width: `${area.masteryPercent}%` }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-[#111827] tabular-nums">
                          {area.masteryPercent}%
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#374151]">
                        <Users className="size-3.5 text-[#6B7280]" aria-hidden="true" />
                        <span>{area.helpersCount} orang</span>
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <p
                        className={[
                          "text-xs font-semibold",
                          isSafe ? "text-[#15803D]" : "text-[#B45309]",
                        ].join(" ")}
                      >
                        {area.status}
                      </p>
                      {area.statusNote && (
                        <p className="mt-0.5 text-xs text-[#6B7280]">{area.statusNote}</p>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Privacy Footnote */}
        <p className="max-w-3xl text-xs leading-relaxed text-[#6B7280]">
          &ldquo;Bisa membantu&rdquo; dihitung dari anggota yang sudah lolos cek pemahaman. Nama dan skor anggota lain tidak ditampilkan; sesi berbagi diatur tanpa menyebut siapa yang belum paham.
        </p>
      </div>

      {/* Lightweight 10-Min Pairing Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pairing-modal-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="pairing-modal-title" className="text-lg font-bold text-[#111827]">
                  Jadwalkan sesi berbagi 10 menit
                </h2>
                <p className="mt-1 text-xs text-[#6B7280]">
                  Membahas Login & keamanan akun serta Komunikasi web dan HP tanpa menyebut skor pribadi anggota.
                </p>
              </div>
              <button
                type="button"
                aria-label="Tutup dialog"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-[#6B7280] transition-colors hover:bg-[#F3F4F6] hover:text-[#111827]"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-2">
              <p className="text-xs font-medium text-[#111827]">Pilih waktu singkat</p>
              {[
                "Hari ini · 16.00 (10 menit)",
                "Besok · 10.00 (10 menit)",
                "Besok · 19.30 (10 menit)",
              ].map((slot) => {
                const active = selectedSlot === slot
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={[
                      "block w-full rounded-xl border px-3.5 py-2.5 text-left text-[13px] font-medium transition-colors",
                      active
                        ? "border-[#1D6CF2] bg-[#EEF4FF] text-[#111827]"
                        : "border-[#E5E7EB] bg-white text-[#374151] hover:bg-[#F9FAFB]",
                    ].join(" ")}
                  >
                    {slot}
                  </button>
                )
              })}
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg bg-[#F3F4F6] px-4 py-2 text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#E5E7EB]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  scheduleSharingSession()
                  setModalOpen(false)
                }}
                className="rounded-lg bg-[#1D6CF2] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#1558D6]"
              >
                Konfirmasi sesi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
