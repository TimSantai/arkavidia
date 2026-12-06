import { useState } from "react"
import { useNavigate } from "react-router"
import { AlertCircle, ArrowRight, CheckCircle2, Info } from "lucide-react"
import { usePrototypeStore } from "../prototypeContext"

type CheckViewMode = "abstain" | "error" | "editing" | "passed"

const DEFAULT_ANSWER =
  "Mungkin karena Dimas yang buat, jadi ikut saja. Aku kurang yakin detailnya."

export function CekPemahamanPage() {
  const navigate = useNavigate()
  const { setSelectedDecisionId, setDraftTeamInput } = usePrototypeStore()

  const [mode, setMode] = useState<CheckViewMode>("abstain")
  const [answerText, setAnswerText] = useState(DEFAULT_ANSWER)
  const [requestedHelp, setRequestedHelp] = useState(false)
  const [savedDraftNotice, setSavedDraftNotice] = useState(false)

  const handleOpenDecision = () => {
    setSelectedDecisionId("dec-token")
    navigate("/decisions")
  }

  const handleRequestDimas = () => {
    setRequestedHelp(true)
    setDraftTeamInput("@Dimas boleh bantu jelaskan singkat (10 menit) alasan memilih token untuk login?")
  }

  const handleSubmitNewAnswer = () => {
    const lower = answerText.toLowerCase()
    if (lower.includes("web") || lower.includes("hp") || lower.includes("stateless")) {
      setMode("passed")
      return
    }
    setMode("abstain")
  }

  return (
    <div className="flex h-full min-h-0 flex-col overflow-y-auto bg-white">
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-between px-6 py-10">
        <div>
          {/* Progress Header */}
          <div className="flex items-center justify-between text-xs text-[#6B7280]">
            <span>Pertanyaan 2 dari 3</span>
            <span>Latihan, bukan nilai</span>
          </div>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
            <div className="h-full w-2/3 rounded-full bg-[#1D6CF2]" />
          </div>

          {/* Question */}
          <h1 className="mt-7 text-[22px] font-bold leading-snug tracking-tight text-[#111827]">
            Dengan kata-katamu sendiri, kenapa tim memilih login memakai token?
          </h1>

          <button
            type="button"
            onClick={handleOpenDecision}
            className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1D6CF2] transition-colors hover:underline"
          >
            <span>Lihat keputusan ini</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </button>

          {/* Answer Display / Editor */}
          <div className="mt-7">
            <label htmlFor="cek-answer-box" className="block text-xs font-medium text-[#6B7280]">
              Jawabanmu
            </label>

            {mode === "editing" ? (
              <div className="mt-2 space-y-3">
                <textarea
                  id="cek-answer-box"
                  rows={3}
                  value={answerText}
                  onChange={(e) => setAnswerText(e.target.value)}
                  placeholder="Tulis penjelasanmu dengan kata-katamu sendiri (mis. dipakai di web dan HP sekaligus)..."
                  className="w-full rounded-xl border border-[#D1D5DB] bg-white px-4 py-3 text-base sm:text-sm leading-relaxed text-[#111827] focus:border-[#1D6CF2] focus:outline-none"
                />
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleSubmitNewAnswer}
                    className="rounded-lg bg-[#1D6CF2] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#1558D6]"
                  >
                    Kirim jawaban
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode("abstain")}
                    className="rounded-lg bg-[#F3F4F6] px-4 py-2 text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#E5E7EB]"
                  >
                    Batal
                  </button>
                </div>
              </div>
            ) : (
              <div
                id="cek-answer-box"
                className="mt-2 rounded-xl bg-[#F3F4F6] px-4 py-3 text-sm leading-relaxed text-[#111827]"
              >
                {answerText}
              </div>
            )}
          </div>

          {/* State Card 03: AI belum yakin */}
          {mode === "abstain" && (
            <>
              <div className="mt-4 rounded-xl border border-[#E5E7EB] bg-white p-5">
                <div className="flex items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#F3F4F6] text-[#6B7280]">
                    <Info className="size-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#111827]">
                      AI belum yakin menilai jawaban ini
                    </p>
                    <p className="mt-0.5 text-[13px] leading-relaxed text-[#4B5563]">
                      Daripada menebak, kami minta Dimas membantu menjelaskan. Skor pemahamanmu tidak berubah.
                    </p>
                  </div>
                </div>

                <hr className="my-4 border-[#F3F4F6]" />

                <div className="flex items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#E5E7EB] text-xs font-semibold text-[#374151]">
                    D
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#111827]">Dimas Pratama</p>
                    <p className="text-xs text-[#6B7280]">
                      Menulis keputusan ini · biasanya membalas di hari yang sama
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleRequestDimas}
                    className="rounded-lg bg-[#1D6CF2] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#1558D6]"
                  >
                    {requestedHelp
                      ? "Permintaan dikirim ke Dimas"
                      : "Minta Dimas jelaskan (10 menit)"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRequestedHelp(false)
                      setMode("editing")
                    }}
                    className="rounded-lg bg-[#F3F4F6] px-4 py-2 text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#E5E7EB]"
                  >
                    Jawab ulang
                  </button>
                </div>
              </div>
              <p className="mt-3 text-xs text-[#6B7280]">
                Jawabanmu hanya terlihat olehmu dan Dimas.
              </p>
            </>
          )}

          {/* State Card 07: Jawabanmu belum terkirim */}
          {mode === "error" && (
            <>
              <div className="mt-4 rounded-xl border border-[#E5E7EB] bg-white p-5">
                <div className="flex items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#FEE2E2] text-[#DC2626]">
                    <AlertCircle className="size-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#111827]">
                      Jawabanmu belum terkirim
                    </p>
                    <p className="mt-0.5 text-[13px] leading-relaxed text-[#4B5563]">
                      Koneksi terputus saat mengirim. Jawabanmu masih tersimpan di sini, jadi tidak perlu mengetik ulang.
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSavedDraftNotice(false)
                      handleSubmitNewAnswer()
                    }}
                    className="rounded-lg bg-[#1D6CF2] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#1558D6]"
                  >
                    Kirim ulang
                  </button>
                  <button
                    type="button"
                    onClick={() => setSavedDraftNotice(true)}
                    className="rounded-lg bg-[#F3F4F6] px-4 py-2 text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#E5E7EB]"
                  >
                    {savedDraftNotice ? "Tersimpan di draf lokal" : "Simpan untuk nanti"}
                  </button>
                </div>
              </div>
              <p className="mt-3 text-xs text-[#6B7280]">
                Jawabanmu hanya terlihat olehmu sampai berhasil dikirim.
              </p>
            </>
          )}

          {/* State Card: Verified Answer */}
          {mode === "passed" && (
            <>
              <div className="mt-4 rounded-xl border border-[#E5E7EB] bg-white p-5">
                <div className="flex items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[#15803D]">
                    <CheckCircle2 className="size-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#111827]">
                      Penjelasanmu sudah tepat
                    </p>
                    <p className="mt-0.5 text-[13px] leading-relaxed text-[#4B5563]">
                      Poin kunci tentang penggunaan token untuk aplikasi web dan HP sudah tercakup dengan jelas. Latihan ini tidak menjadi nilai kuliah.
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => navigate("/understanding")}
                    className="rounded-lg bg-[#1D6CF2] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#1558D6]"
                  >
                    Lihat Pemahaman Tim
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAnswerText(DEFAULT_ANSWER)
                      setMode("abstain")
                    }}
                    className="rounded-lg bg-[#F3F4F6] px-4 py-2 text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#E5E7EB]"
                  >
                    Ulangi demo
                  </button>
                </div>
              </div>
              <p className="mt-3 text-xs text-[#6B7280]">
                Skor pemahaman diperbarui secara pribadi hanya untukmu.
              </p>
            </>
          )}
        </div>

        {/* Demo State Switcher (allows viewing Screen 03 & Screen 07 directly) */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#F3F4F6] pt-4 text-xs text-[#6B7280]">
          <span>Pratinjau state mockup:</span>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setSavedDraftNotice(false)
                setMode("abstain")
              }}
              className={[
                "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                mode === "abstain"
                  ? "bg-[#EEF4FF] text-[#1D6CF2]"
                  : "bg-[#F3F4F6] text-[#4B5563] hover:text-[#111827]",
              ].join(" ")}
            >
              03 · AI belum yakin
            </button>
            <button
              type="button"
              onClick={() => setMode("error")}
              className={[
                "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                mode === "error"
                  ? "bg-[#FEF2F2] text-[#DC2626]"
                  : "bg-[#F3F4F6] text-[#4B5563] hover:text-[#111827]",
              ].join(" ")}
            >
              07 · Koneksi terputus
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
