import { createContext, useContext } from "react"

export type DecisionStatus = "Disepakati" | "Menunggu persetujuan" | "Diganti"

export interface DecisionAlternative {
  readonly title: string
  readonly reason: string
}

export interface TeamDecision {
  readonly id: string
  readonly title: string
  readonly status: DecisionStatus
  readonly authorName: string
  readonly authorShort: string
  readonly authorInitial: string
  readonly dateShort: string
  readonly dateFull: string
  readonly why: string
  readonly alternatives: readonly DecisionAlternative[]
  readonly history: readonly string[]
  readonly asOfOrder: number
  readonly area: string
}

export interface ChatProposal {
  readonly id: string
  readonly decisionId: string
  readonly title: string
  readonly description: string
  readonly status: "pending" | "saved" | "rejected"
}

export interface TeamChatMessage {
  readonly id: string
  readonly senderName: string
  readonly senderInitial: string
  readonly time: string
  readonly content: string
  readonly isAssistant?: boolean
  readonly sharedTag?: string
  readonly proposalId?: string
}

export interface UnderstandingArea {
  readonly id: string
  readonly name: string
  readonly description: string
  readonly masteryPercent: number
  readonly helpersCount: number
  readonly status: "Aman" | "Perlu cadangan"
  readonly statusNote?: string
}

export interface PrivateNoteMessage {
  readonly id: string
  readonly dateGroup: string
  readonly role: "user" | "assistant"
  readonly content: string
  readonly shareable?: {
    readonly defaultSummary: string
    readonly defaultTitle: string
    readonly defaultArea: string
    readonly piiNote: string
  }
  readonly sourceDecision?: {
    readonly decisionId: string
    readonly label: string
  }
}

export interface TeamMember {
  readonly id: string
  readonly name: string
  readonly initial: string
}

export interface PrototypeContextValue {
  readonly projectName: string
  readonly teamLabel: string
  readonly memberCountSummary: string
  readonly currentUser: { readonly name: string; readonly initial: string; readonly plan: string }
  readonly members: readonly TeamMember[]
  readonly chatUnreadCount: number
  readonly checkPendingCount: number
  readonly pendingDecisionsCount: number
  readonly decisions: readonly TeamDecision[]
  readonly proposals: Record<string, ChatProposal>
  readonly teamMessages: readonly TeamChatMessage[]
  readonly understandingAreas: readonly UnderstandingArea[]
  readonly privateMessages: readonly PrivateNoteMessage[]
  readonly selectedDecisionId: string
  readonly setSelectedDecisionId: (id: string) => void
  readonly draftTeamInput: string
  readonly setDraftTeamInput: (text: string) => void
  readonly sharedSessionScheduled: boolean
  readonly scheduleSharingSession: () => void
  readonly sendTeamMessage: (text: string) => void
  readonly approveProposal: (proposalId: string, editedTitle?: string) => void
  readonly rejectProposal: (proposalId: string) => void
  readonly approveDecisionById: (decisionId: string) => void
  readonly sendPrivateMessage: (text: string) => void
  readonly shareSummaryToTeam: (payload: { title: string; summary: string; area: string }) => void
  readonly resetPrototype: () => void
}

export const PrototypeContext = createContext<PrototypeContextValue | null>(null)

export function usePrototypeStore(): PrototypeContextValue {
  const ctx = useContext(PrototypeContext)
  if (!ctx) {
    throw new Error("usePrototypeStore harus digunakan di dalam PrototypeProvider")
  }
  return ctx
}
