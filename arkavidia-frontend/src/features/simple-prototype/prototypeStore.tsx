import {
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import {
  PrototypeContext,
  type ChatProposal,
  type PrivateNoteMessage,
  type PrototypeContextValue,
  type TeamChatMessage,
  type TeamDecision,
  type TeamMember,
  type UnderstandingArea,
} from "./prototypeContext"

const INITIAL_MEMBERS: readonly TeamMember[] = [
  { id: "dimas", name: "Dimas Pratama", initial: "D" },
  { id: "budi", name: "Budi Santoso", initial: "B" },
  { id: "sari", name: "Sari Wulandari", initial: "S" },
  { id: "rani", name: "Rani Kusuma", initial: "R" },
]

const INITIAL_DECISIONS: readonly TeamDecision[] = [
  {
    id: "dec-mvc",
    title: "Aplikasi dibagi jadi tiga bagian: data, tampilan, dan logika",
    status: "Disepakati",
    authorName: "Rani Kusuma",
    authorShort: "Rani",
    authorInitial: "R",
    dateShort: "5 Nov",
    dateFull: "5 Nov 2026",
    why: "Supaya empat orang bisa mengerjakan bagian berbeda bersamaan, dan logika antrean bisa diuji tanpa menunggu tampilannya selesai.",
    alternatives: [
      {
        title: "Arsitektur berlapis yang lebih lengkap",
        reason: "Terlalu berat untuk proyek 4 minggu.",
      },
      {
        title: "Tanpa pembagian yang jelas",
        reason: "Sulit dibagi ke anggota dan sulit diuji.",
      },
    ],
    history: [
      "5 Nov · Diusulkan di Obrolan Tim",
      "5 Nov · Disepakati oleh 4 dari 4 anggota",
    ],
    asOfOrder: 2,
    area: "Struktur aplikasi",
  },
  {
    id: "dec-token",
    title: "Login memakai token, bukan sesi biasa",
    status: "Disepakati",
    authorName: "Dimas Pratama",
    authorShort: "Dimas",
    authorInitial: "D",
    dateShort: "10 Nov",
    dateFull: "10 Nov 2026",
    why: "Karena aplikasinya dipakai di web dan di HP sekaligus, dan token lebih mudah dipakai di keduanya tanpa bergantung pada sesi di server.",
    alternatives: [
      {
        title: "Login memakai sesi biasa",
        reason: "Kurang cocok dipakai bersamaan antara aplikasi web dan aplikasi HP.",
      },
    ],
    history: [
      "10 Nov · Diusulkan di Obrolan Tim",
      "10 Nov · Disepakati oleh 4 dari 4 anggota",
      "10 Nov · Menggantikan Login memakai sesi biasa",
    ],
    asOfOrder: 3,
    area: "Login & keamanan akun",
  },
  {
    id: "dec-queue",
    title: "Nomor antrean tidak boleh ganda di poli yang sama",
    status: "Menunggu persetujuan",
    authorName: "Budi Santoso",
    authorShort: "Budi",
    authorInitial: "B",
    dateShort: "18 Nov",
    dateFull: "18 Nov 2026",
    why: "Mengunci nomor antrean per poli per hari agar dua loket tidak mungkin mengeluarkan nomor yang sama secara bersamaan.",
    alternatives: [
      {
        title: "Nomor antrean global tanpa penguncian per poli",
        reason: "Rawan terjadi nomor ganda ketika dua loket memproses pasien bersamaan.",
      },
    ],
    history: [
      "18 Nov · Diusulkan di Obrolan Tim",
      "18 Nov · Menunggu persetujuan anggota tim",
    ],
    asOfOrder: 4,
    area: "Database antrean",
  },
  {
    id: "dec-session",
    title: "Login memakai sesi biasa",
    status: "Diganti",
    authorName: "Dimas Pratama",
    authorShort: "Dimas",
    authorInitial: "D",
    dateShort: "4 Nov",
    dateFull: "4 Nov 2026",
    why: "Pendekatan awal sebelum kebutuhan akses dari aplikasi HP ditambahkan ke proyek.",
    alternatives: [
      {
        title: "Tanpa autentikasi pengguna",
        reason: "Tidak memenuhi keamanan data pasien klinik.",
      },
    ],
    history: [
      "4 Nov · Disepakati sementara",
      "10 Nov · Diganti oleh Login memakai token, bukan sesi biasa",
    ],
    asOfOrder: 1,
    area: "Login & keamanan akun",
  },
]

const INITIAL_PROPOSALS: Record<string, ChatProposal> = {
  "prop-queue": {
    id: "prop-queue",
    decisionId: "dec-queue",
    title: "Nomor antrean tidak boleh ganda di poli yang sama",
    description:
      "Kalau disimpan, keputusan ini masuk ke Keputusan Tim dan bisa ditanyakan siapa saja nanti.",
    status: "pending",
  },
}

const INITIAL_TEAM_CHAT: readonly TeamChatMessage[] = [
  {
    id: "msg-1",
    senderName: "Dimas Pratama",
    senderInitial: "D",
    time: "11.40",
    content: "Login sudah bisa dipakai. Sebelum demo, tolong dicoba dari HP masing-masing ya.",
  },
  {
    id: "msg-2",
    senderName: "Rani Kusuma",
    senderInitial: "R",
    time: "11.52",
    content: "Siap, nanti malam aku coba.",
  },
  {
    id: "msg-3",
    senderName: "Budi Santoso",
    senderInitial: "B",
    time: "11.59",
    content:
      "Usul: nomor antrean dikunci per poli per hari, jadi dua loket nggak mungkin kasih nomor yang sama.",
    proposalId: "prop-queue",
  },
]

const INITIAL_UNDERSTANDING: readonly UnderstandingArea[] = [
  {
    id: "area-mvc",
    name: "Struktur aplikasi",
    description: "Pembagian data, tampilan, dan logika",
    masteryPercent: 92,
    helpersCount: 3,
    status: "Aman",
  },
  {
    id: "area-auth",
    name: "Login & keamanan akun",
    description: "Cara pengguna masuk dengan aman",
    masteryPercent: 42,
    helpersCount: 1,
    status: "Perlu cadangan",
    statusNote: "Baru 1 orang yang paham",
  },
  {
    id: "area-db",
    name: "Database antrean",
    description: "Penyimpanan nomor antrean per poli",
    masteryPercent: 73,
    helpersCount: 3,
    status: "Aman",
  },
  {
    id: "area-sync",
    name: "Komunikasi web dan HP",
    description: "Cara aplikasi web dan HP bertukar data",
    masteryPercent: 38,
    helpersCount: 1,
    status: "Perlu cadangan",
    statusNote: "Baru 1 orang yang paham",
  },
]

const INITIAL_PRIVATE_NOTES: readonly PrivateNoteMessage[] = [
  {
    id: "priv-1",
    dateGroup: "Rabu, 5 November",
    role: "user",
    content:
      "Bantu bandingkan pola MVC dengan Clean Architecture untuk proyek 4 minggu. Catatan: kalau dosen tanya, hubungi aku di 0800-1234-5678 atau rani@contoh.ac.id.",
  },
  {
    id: "priv-2",
    dateGroup: "Rabu, 5 November",
    role: "assistant",
    content:
      "Untuk 4 minggu dengan 4 orang, MVC lebih pas. Pembagiannya jelas dan cukup ringan untuk diuji. Clean Architecture menambah banyak lapisan yang belum kalian butuhkan.",
    shareable: {
      defaultSummary:
        "Untuk proyek 4 minggu dengan 4 orang, MVC lebih pas daripada Clean Architecture: pembagiannya jelas dan cukup ringan untuk diuji.",
      defaultTitle: "Perbandingan MVC dan Clean Architecture",
      defaultArea: "Struktur aplikasi",
      piiNote: "Nomor HP dan email tidak ikut dibagikan",
    },
  },
  {
    id: "priv-3",
    dateGroup: "Rabu, 19 November",
    role: "user",
    content: "Kenapa tim akhirnya pakai token untuk login? Aku belum ikut diskusinya.",
  },
  {
    id: "priv-4",
    dateGroup: "Rabu, 19 November",
    role: "assistant",
    content:
      "Karena aplikasinya dipakai di web dan di HP sekaligus, dan token lebih mudah dipakai di keduanya. Ini diputuskan Dimas pada 10 November.",
    sourceDecision: {
      decisionId: "dec-token",
      label: "Sumber: Keputusan Tim, 10 Nov",
    },
  },
]

function maskPii(text: string): { sanitized: string; masked: boolean } {
  const withoutPhone = text.replace(/\b0\d{3,4}[-.\s]?\d{3,4}[-.\s]?\d{3,5}\b/g, "[nomor disamarkan]")
  const withoutEmail = withoutPhone.replace(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, "[email disamarkan]")
  return {
    sanitized: withoutEmail,
    masked: withoutEmail !== text,
  }
}

export function PrototypeProvider({ children }: { readonly children: ReactNode }) {
  const [decisions, setDecisions] = useState<readonly TeamDecision[]>(INITIAL_DECISIONS)
  const [proposals, setProposals] = useState<Record<string, ChatProposal>>(INITIAL_PROPOSALS)
  const [teamMessages, setTeamMessages] = useState<readonly TeamChatMessage[]>(INITIAL_TEAM_CHAT)
  const [understandingAreas] = useState<readonly UnderstandingArea[]>(INITIAL_UNDERSTANDING)
  const [privateMessages, setPrivateMessages] = useState<readonly PrivateNoteMessage[]>(INITIAL_PRIVATE_NOTES)
  const [selectedDecisionId, setSelectedDecisionId] = useState<string>("dec-mvc")
  const [draftTeamInput, setDraftTeamInput] = useState<string>("")
  const [sharedSessionScheduled, setSharedSessionScheduled] = useState<boolean>(false)

  const pendingDecisionsCount = useMemo(
    () => decisions.filter((item) => item.status === "Menunggu persetujuan").length,
    [decisions],
  )

  const sendTeamMessage = useCallback((rawText: string) => {
    const trimmed = rawText.trim()
    if (!trimmed) return

    const now = new Date()
    const time = `${String(now.getHours()).padStart(2, "0")}.${String(now.getMinutes()).padStart(2, "0")}`
    const userMsg: TeamChatMessage = {
      id: `msg-${Date.now()}`,
      senderName: "Rani Kusuma",
      senderInitial: "R",
      time,
      content: trimmed,
    }

    if (trimmed.toLowerCase().includes("@asisten")) {
      const assistantReply: TeamChatMessage = {
        id: `msg-ai-${Date.now() + 1}`,
        senderName: "Asisten tim",
        senderInitial: "A",
        time,
        isAssistant: true,
        content:
          "Catatan konteks tim (hanya dari Obrolan Tim & Keputusan Tim): Login saat ini memakai token agar konsisten di web dan HP (keputusan Dimas, 10 Nov). Ruang Catatan Pribadi anggota tidak dapat diakses oleh asisten tim.",
      }
      setTeamMessages((prev) => [...prev, userMsg, assistantReply])
      return
    }

    setTeamMessages((prev) => [...prev, userMsg])
  }, [])

  const approveDecisionById = useCallback((decisionId: string) => {
    setDecisions((prev) =>
      prev.map((d) =>
        d.id === decisionId
          ? {
              ...d,
              status: "Disepakati",
              history: d.history.some((h) => h.includes("Disepakati"))
                ? d.history
                : [...d.history.filter((h) => !h.includes("Menunggu")), "Hari ini · Disepakati oleh tim"],
            }
          : d,
      ),
    )
  }, [])

  const approveProposal = useCallback(
    (proposalId: string, editedTitle?: string) => {
      const proposal = proposals[proposalId]
      if (!proposal) return

      const finalTitle = editedTitle?.trim() || proposal.title
      setProposals((prev) => ({
        ...prev,
        [proposalId]: {
          ...proposal,
          title: finalTitle,
          status: "saved",
        },
      }))

      setDecisions((prev) =>
        prev.map((d) =>
          d.id === proposal.decisionId
            ? {
                ...d,
                title: finalTitle,
                status: "Disepakati",
                history: [
                  "18 Nov · Diusulkan di Obrolan Tim",
                  "Hari ini · Disimpan sebagai keputusan tim",
                ],
              }
            : d,
        ),
      )
      setSelectedDecisionId(proposal.decisionId)
    },
    [proposals],
  )

  const rejectProposal = useCallback((proposalId: string) => {
    setProposals((prev) => {
      const target = prev[proposalId]
      if (!target) return prev
      return {
        ...prev,
        [proposalId]: {
          ...target,
          status: "rejected",
        },
      }
    })
  }, [])

  const sendPrivateMessage = useCallback((rawText: string) => {
    const trimmed = rawText.trim()
    if (!trimmed) return

    const userNote: PrivateNoteMessage = {
      id: `priv-${Date.now()}`,
      dateGroup: "Hari ini",
      role: "user",
      content: trimmed,
    }

    const { sanitized } = maskPii(trimmed)
    const assistantNote: PrivateNoteMessage = {
      id: `priv-ai-${Date.now() + 1}`,
      dateGroup: "Hari ini",
      role: "assistant",
      content:
        "Catatan pribadi tersimpan hanya untukmu. Kalau poin intinya relevan untuk anggota lain, kamu bisa membagikan ringkasan tanpa detail pribadimu.",
      shareable: {
        defaultSummary: sanitized,
        defaultTitle: "Ringkasan diskusi catatan pribadi",
        defaultArea: "Struktur aplikasi",
        piiNote: "Nomor HP dan email tidak ikut dibagikan",
      },
    }

    setPrivateMessages((prev) => [...prev, userNote, assistantNote])
  }, [])

  const shareSummaryToTeam = useCallback(
    (payload: { title: string; summary: string; area: string }) => {
      const now = new Date()
      const time = `${String(now.getHours()).padStart(2, "0")}.${String(now.getMinutes()).padStart(2, "0")}`
      const sharedMsg: TeamChatMessage = {
        id: `msg-share-${Date.now()}`,
        senderName: "Rani Kusuma",
        senderInitial: "R",
        time,
        sharedTag: `Ringkasan dibagikan · ${payload.area}`,
        content: `${payload.title}: ${payload.summary}`,
      }
      setTeamMessages((prev) => [...prev, sharedMsg])
    },
    [],
  )

  const scheduleSharingSession = useCallback(() => {
    setSharedSessionScheduled(true)
  }, [])

  const resetPrototype = useCallback(() => {
    setDecisions(INITIAL_DECISIONS)
    setProposals(INITIAL_PROPOSALS)
    setTeamMessages(INITIAL_TEAM_CHAT)
    setPrivateMessages(INITIAL_PRIVATE_NOTES)
    setSelectedDecisionId("dec-mvc")
    setDraftTeamInput("")
    setSharedSessionScheduled(false)
  }, [])

  const value = useMemo<PrototypeContextValue>(
    () => ({
      projectName: "Sistem Antrean Klinik",
      teamLabel: "Kelompok 4 · PBO",
      memberCountSummary: "Sistem Antrean Klinik · 4 dari 8 anggota",
      currentUser: {
        name: "Rani Kusuma",
        initial: "R",
        plan: "Paket Pro",
      },
      members: INITIAL_MEMBERS,
      chatUnreadCount: 3,
      checkPendingCount: 2,
      pendingDecisionsCount,
      decisions,
      proposals,
      teamMessages,
      understandingAreas,
      privateMessages,
      selectedDecisionId,
      setSelectedDecisionId,
      draftTeamInput,
      setDraftTeamInput,
      sharedSessionScheduled,
      scheduleSharingSession,
      sendTeamMessage,
      approveProposal,
      rejectProposal,
      approveDecisionById,
      sendPrivateMessage,
      shareSummaryToTeam,
      resetPrototype,
    }),
    [
      pendingDecisionsCount,
      decisions,
      proposals,
      teamMessages,
      understandingAreas,
      privateMessages,
      selectedDecisionId,
      draftTeamInput,
      sharedSessionScheduled,
      scheduleSharingSession,
      sendTeamMessage,
      approveProposal,
      rejectProposal,
      approveDecisionById,
      sendPrivateMessage,
      shareSummaryToTeam,
      resetPrototype,
    ],
  )

  return <PrototypeContext.Provider value={value}>{children}</PrototypeContext.Provider>
}
