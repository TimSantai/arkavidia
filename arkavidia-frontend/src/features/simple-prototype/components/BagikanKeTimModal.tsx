import { useEffect, useState, type FormEvent } from "react"
import { EyeOff, X } from "lucide-react"

interface BagikanKeTimModalProps {
  readonly onClose: () => void
  readonly initialSummary: string
  readonly initialTitle: string
  readonly initialArea: string
  readonly piiNote: string
  readonly onSubmitShare: (payload: {
    title: string
    summary: string
    area: string
  }) => void
}

const PROJECT_AREAS = [
  "Struktur aplikasi",
  "Login & keamanan akun",
  "Database antrean",
  "Komunikasi web dan HP",
]

export function BagikanKeTimModal({
  onClose,
  initialSummary,
  initialTitle,
  initialArea,
  piiNote,
  onSubmitShare,
}: BagikanKeTimModalProps) {
  const [summary, setSummary] = useState(initialSummary)
  const [isEditingSummary, setIsEditingSummary] = useState(false)
  const [title, setTitle] = useState(initialTitle)
  const [area, setArea] = useState(initialArea)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [onClose])

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!summary.trim() || !title.trim()) return
    onSubmitShare({
      title: title.trim(),
      summary: summary.trim(),
      area,
    })
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-to-team-title"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[460px] rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="share-to-team-title"
              className="text-lg font-bold tracking-tight text-[#111827]"
            >
              Bagikan ke tim
            </h2>
            <p className="mt-1 text-xs text-[#6B7280]">
              Tim hanya menerima ringkasan ini. Catatan aslimu tetap pribadi.
            </p>
          </div>
          <button
            type="button"
            aria-label="Tutup modal"
            onClick={onClose}
            className="rounded-lg p-1 text-[#6B7280] transition-colors hover:bg-[#F3F4F6] hover:text-[#111827]"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        {/* Redacted Summary */}
        <div className="mt-5">
          <label
            htmlFor="shared-summary-field"
            className="block text-xs font-medium text-[#111827]"
          >
            Ringkasan yang dibagikan
          </label>

          {isEditingSummary ? (
            <textarea
              id="shared-summary-field"
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] p-3.5 text-base sm:text-[13px] leading-relaxed text-[#111827] focus:border-[#1D6CF2] focus:bg-white focus:outline-none"
            />
          ) : (
            <div
              id="shared-summary-field"
              className="mt-1.5 rounded-xl bg-[#F3F4F6] p-3.5 text-[13px] leading-relaxed text-[#111827]"
            >
              {summary}
            </div>
          )}

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 text-[#6B7280]">
              <EyeOff className="size-3.5 text-[#6B7280]" aria-hidden="true" />
              <span>{piiNote}</span>
            </span>
            <button
              type="button"
              onClick={() => setIsEditingSummary((prev) => !prev)}
              className="font-medium text-[#1D6CF2] hover:underline"
            >
              {isEditingSummary ? "Selesai ubah" : "Ubah ringkasan"}
            </button>
          </div>
        </div>

        {/* Title Input */}
        <div className="mt-4">
          <label
            htmlFor="share-title-input"
            className="block text-xs font-medium text-[#111827]"
          >
            Judul
          </label>
          <input
            id="share-title-input"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#D1D5DB] bg-white px-3 py-2 text-base sm:text-[13px] text-[#111827] focus:border-[#1D6CF2] focus:outline-none"
          />
        </div>

        {/* Project Area Select */}
        <div className="mt-4">
          <label
            htmlFor="share-area-select"
            className="block text-xs font-medium text-[#111827]"
          >
            Bagian proyek
          </label>
          <select
            id="share-area-select"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#D1D5DB] bg-white px-3 py-2 text-base sm:text-[13px] text-[#111827] focus:border-[#1D6CF2] focus:outline-none"
          >
            {PROJECT_AREAS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Footer Buttons */}
        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#F3F4F6] px-4 py-2 text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#E5E7EB]"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={!summary.trim() || !title.trim()}
            className="rounded-lg bg-[#1D6CF2] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#1558D6] disabled:bg-[#93C5FD]"
          >
            Bagikan ke tim
          </button>
        </div>
      </form>
    </div>
  )
}
