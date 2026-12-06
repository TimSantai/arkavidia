import { useEffect, useRef, useState, type FormEvent } from "react"
import { useNavigate } from "react-router"
import { ArrowRight, ArrowUp, Bot, Check } from "lucide-react"
import { usePrototypeStore } from "../prototypeContext"

export function ObrolanTimPage() {
  const navigate = useNavigate()
  const {
    memberCountSummary,
    members,
    teamMessages,
    proposals,
    draftTeamInput,
    setDraftTeamInput,
    sendTeamMessage,
    approveProposal,
    rejectProposal,
    setSelectedDecisionId,
  } = usePrototypeStore()

  const [editingProposalId, setEditingProposalId] = useState<string | null>(null)
  const [editedTitle, setEditedTitle] = useState("")
  const bottomRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [teamMessages.length])

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!draftTeamInput.trim()) return
    sendTeamMessage(draftTeamInput)
    setDraftTeamInput("")
  }

  return (
    <div className="flex h-full min-h-0 flex-col bg-white">
      {/* Header */}
      <header className="flex shrink-0 items-center justify-between gap-4 border-b border-[#E5E7EB] px-6 py-4">
        <div className="min-w-0">
          <h1 className="text-[22px] font-bold tracking-tight text-[#111827]">
            Obrolan Tim
          </h1>
          <p className="mt-0.5 text-xs text-[#6B7280]">{memberCountSummary}</p>
        </div>

        <div className="flex shrink-0 items-center" aria-label="Anggota tim aktif">
          {members.map((member) => (
            <span
              key={member.id}
              title={member.name}
              className="-ml-1.5 first:ml-0 inline-flex size-7 items-center justify-center rounded-full border-2 border-white bg-[#E5E7EB] text-xs font-medium text-[#374151]"
            >
              {member.initial}
            </span>
          ))}
        </div>
      </header>

      {/* Scrollable Chat Stream */}
      <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
        <div className="mx-auto max-w-2xl space-y-5">
          <p className="text-center text-xs text-[#6B7280]">Selasa, 18 November</p>

          {teamMessages.map((msg) => {
            const proposal = msg.proposalId ? proposals[msg.proposalId] : undefined

            return (
              <div key={msg.id} className="space-y-3">
                <div className="flex items-start gap-3">
                  <div
                    className={
                      msg.isAssistant
                        ? "flex size-8 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-[#1D6CF2]"
                        : "flex size-8 shrink-0 items-center justify-center rounded-full bg-[#E5E7EB] text-xs font-semibold text-[#374151]"
                    }
                  >
                    {msg.isAssistant ? (
                      <Bot className="size-4" aria-hidden="true" />
                    ) : (
                      msg.senderInitial
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="text-[13px] font-semibold text-[#111827]">
                        {msg.senderName}
                      </span>
                      <span className="text-xs text-[#6B7280]">{msg.time}</span>
                      {msg.sharedTag && (
                        <span className="rounded-md bg-[#EEF4FF] px-2 py-0.5 text-xs font-medium text-[#1D6CF2]">
                          {msg.sharedTag}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#1F2937]">
                      {msg.content}
                    </p>
                  </div>
                </div>

                {/* Inline AI Proposal Card */}
                {proposal && (
                  <div className="ml-11 rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-xs">
                    <div className="flex items-center gap-1.5 text-xs text-[#6B7280]">
                      <Bot className="size-3.5 text-[#4B5563]" aria-hidden="true" />
                      <span>Asisten tim menangkap usulan ini</span>
                    </div>

                    {editingProposalId === proposal.id ? (
                      <div className="mt-2.5 space-y-2">
                        <label
                          htmlFor={`edit-${proposal.id}`}
                          className="block text-xs font-medium text-[#4B5563]"
                        >
                          Ubah judul keputusan
                        </label>
                        <input
                          id={`edit-${proposal.id}`}
                          type="text"
                          value={editedTitle}
                          onChange={(e) => setEditedTitle(e.target.value)}
                          className="w-full rounded-lg border border-[#D1D5DB] px-3 py-1.5 text-base sm:text-sm text-[#111827] focus:border-[#1D6CF2] focus:outline-none"
                        />
                        <div className="flex items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              approveProposal(proposal.id, editedTitle)
                              setEditingProposalId(null)
                            }}
                            className="rounded-lg bg-[#1D6CF2] px-3.5 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-[#1558D6]"
                          >
                            Simpan perubahan
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingProposalId(null)}
                            className="rounded-lg bg-[#F3F4F6] px-3.5 py-1.5 text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#E5E7EB]"
                          >
                            Batal
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <p className="mt-1.5 text-[15px] font-semibold text-[#111827]">
                          {proposal.title}
                        </p>
                        <p className="mt-1 text-[13px] leading-relaxed text-[#4B5563]">
                          {proposal.description}
                        </p>

                        {proposal.status === "pending" && (
                          <div className="mt-3.5 flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => approveProposal(proposal.id)}
                              className="rounded-lg bg-[#1D6CF2] px-3.5 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-[#1558D6]"
                            >
                              Simpan sebagai keputusan
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditedTitle(proposal.title)
                                setEditingProposalId(proposal.id)
                              }}
                              className="rounded-lg bg-[#F3F4F6] px-3.5 py-1.5 text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#E5E7EB]"
                            >
                              Ubah
                            </button>
                            <button
                              type="button"
                              onClick={() => rejectProposal(proposal.id)}
                              className="rounded-lg bg-[#F3F4F6] px-3.5 py-1.5 text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#E5E7EB]"
                            >
                              Tolak
                            </button>
                          </div>
                        )}

                        {proposal.status === "saved" && (
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#F0FDF4] px-3 py-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#15803D]">
                              <Check className="size-3.5" aria-hidden="true" />
                              Disimpan ke Keputusan Tim
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedDecisionId(proposal.decisionId)
                                navigate("/decisions")
                              }}
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#1D6CF2] hover:underline"
                            >
                              Lihat di Keputusan Tim
                              <ArrowRight className="size-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        )}

                        {proposal.status === "rejected" && (
                          <p className="mt-3 text-xs text-[#6B7280]">
                            Usulan tidak disimpan ke Keputusan Tim.
                          </p>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>
            )
          })}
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
            value={draftTeamInput}
            onChange={(e) => setDraftTeamInput(e.target.value)}
            placeholder="Tulis pesan, atau ketik @asisten untuk bertanya"
            aria-label="Tulis pesan ke Obrolan Tim"
            className="min-w-0 flex-1 bg-transparent py-1.5 text-base sm:text-sm text-[#111827] placeholder:text-[#6B7280] focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Kirim pesan"
            disabled={!draftTeamInput.trim()}
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#1D6CF2] text-white transition-colors hover:bg-[#1558D6] disabled:bg-[#93C5FD]"
          >
            <ArrowUp className="size-4" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  )
}
