import { useEffect, useMemo, useRef, useState, type FormEvent } from "react"
import { useNavigate } from "react-router"
import { ArrowRight, ArrowUp, Bot, Check, Lock, Share } from "lucide-react"
import { BagikanKeTimModal } from "../components/BagikanKeTimModal"
import { usePrototypeStore, type PrivateNoteMessage } from "../prototypeContext"

export function CatatanPribadiPage() {
  const navigate = useNavigate()
  const {
    privateMessages,
    sendPrivateMessage,
    shareSummaryToTeam,
    setSelectedDecisionId,
  } = usePrototypeStore()

  const [inputValue, setInputValue] = useState("")
  const [shareTarget, setShareTarget] = useState<PrivateNoteMessage["shareable"] | null>(null)
  const [sharedSuccessBanner, setSharedSuccessBanner] = useState(false)
  const bottomRef = useRef<HTMLDivElement | null>(null)

  const groupedMessages = useMemo(() => {
    const groups: Array<{ date: string; items: PrivateNoteMessage[] }> = []
    for (const msg of privateMessages) {
      const last = groups[groups.length - 1]
      if (!last || last.date !== msg.dateGroup) {
        groups.push({ date: msg.dateGroup, items: [msg] })
      } else {
        last.items.push(msg)
      }
    }
    return groups
  }, [privateMessages])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [privateMessages.length])

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!inputValue.trim()) return
    sendPrivateMessage(inputValue)
    setInputValue("")
  }

  return (
    <div className="flex h-full min-h-0 flex-col bg-white">
      {/* Header */}
      <header className="shrink-0 px-6 pt-5 pb-3">
        <div className="flex items-center gap-2">
          <Lock className="size-5 text-[#111827]" aria-hidden="true" />
          <h1 className="text-[22px] font-bold tracking-tight text-[#111827]">
            Catatan Pribadi
          </h1>
        </div>
        <p className="mt-0.5 text-xs text-[#6B7280]">Hanya kamu yang bisa melihat ini.</p>
      </header>

      {/* Confirmation Notice After Sharing */}
      {sharedSuccessBanner && (
        <div className="mx-6 mb-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] px-4 py-2.5 text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#15803D]">
            <Check className="size-3.5" aria-hidden="true" />
            Ringkasan berhasil dikirim ke Obrolan Tim tanpa nomor HP dan email.
          </span>
          <button
            type="button"
            onClick={() => navigate("/chat")}
            className="inline-flex items-center gap-1 font-medium text-[#1D6CF2] hover:underline"
          >
            Buka Obrolan Tim
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Private Chat Stream */}
      <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6">
        <div className="mx-auto max-w-2xl space-y-6">
          {groupedMessages.map((group) => (
            <div key={group.date} className="space-y-4">
              <p className="text-center text-xs text-[#6B7280]">{group.date}</p>

              {group.items.map((msg) => {
                if (msg.role === "user") {
                  return (
                    <div key={msg.id} className="flex justify-end">
                      <div className="max-w-md rounded-2xl bg-[#1D6CF2] px-4 py-3 text-sm leading-relaxed text-white">
                        {msg.content}
                      </div>
                    </div>
                  )
                }

                return (
                  <div key={msg.id} className="flex max-w-xl items-start gap-2.5">
                    <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#F3F4F6] text-[#4B5563]">
                      <Bot className="size-3.5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-[#6B7280]">Asisten pribadi</p>
                      <p className="mt-1 text-sm leading-relaxed text-[#111827]">
                        {msg.content}
                      </p>

                      {msg.shareable && (
                        <button
                          type="button"
                          onClick={() => setShareTarget(msg.shareable ?? null)}
                          className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1D6CF2] transition-colors hover:underline"
                        >
                          <Share className="size-3.5" aria-hidden="true" />
                          <span>Bagikan ringkasan ke tim</span>
                        </button>
                      )}

                      {msg.sourceDecision && (
                        <button
                          type="button"
                          onClick={() => {
                            if (msg.sourceDecision) {
                              setSelectedDecisionId(msg.sourceDecision.decisionId)
                            }
                            navigate("/decisions")
                          }}
                          className="mt-2 block text-[13px] font-medium text-[#1D6CF2] transition-colors hover:underline"
                        >
                          {msg.sourceDecision.label}
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
      </div>

      {/* Bottom Composer */}
      <div className="shrink-0 px-4 pb-5 pt-2 sm:px-6">
        <form
          onSubmit={handleSubmit}
          className="mx-auto flex max-w-2xl items-center gap-2 rounded-full bg-[#F3F4F6] py-1.5 pr-2 pl-5 border border-transparent focus-within:border-[#D1D5DB] focus-within:bg-white transition-colors"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Tanya atau tulis catatan pribadi"
            aria-label="Tanya atau tulis catatan pribadi"
            className="min-w-0 flex-1 bg-transparent py-1.5 text-base sm:text-sm text-[#111827] placeholder:text-[#6B7280] focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Kirim catatan pribadi"
            disabled={!inputValue.trim()}
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#1D6CF2] text-white transition-colors hover:bg-[#1558D6] disabled:bg-[#93C5FD]"
          >
            <ArrowUp className="size-4" aria-hidden="true" />
          </button>
        </form>
      </div>

      {/* Share Modal (05 - Bagikan ke Tim) */}
      {shareTarget && (
        <BagikanKeTimModal
          key={`${shareTarget.defaultTitle}-${shareTarget.defaultSummary}`}
          onClose={() => setShareTarget(null)}
          initialSummary={shareTarget.defaultSummary}
          initialTitle={shareTarget.defaultTitle}
          initialArea={shareTarget.defaultArea}
          piiNote={shareTarget.piiNote}
          onSubmitShare={(payload) => {
            shareSummaryToTeam(payload)
            setShareTarget(null)
            setSharedSuccessBanner(true)
          }}
        />
      )}
    </div>
  )
}
