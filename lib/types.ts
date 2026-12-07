export type Mail = {
  id: string
  name: string
  email: string
  subject: string
  text: string
  date: string
  read: boolean
  labels: string[]
  body: string
  attachments: unknown[]
  recipients: string[]
  summary?: string | null
  spam?: { likeliness: 'low' | 'mid' | 'high' } | null
  direction?: "incoming" | "outgoing"
  folder?: "drafts" | "unaccepted"
  unacceptedDisposition?: "quarrantine" | "reject"
  unacceptedReason?: string
  senderImage?: string | null
}

export type Account = {
  name: string,
  email: string
  icon: string
}
