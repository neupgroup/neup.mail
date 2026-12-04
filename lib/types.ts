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
  senderImage?: string | null
}

export type Account = {
  name: string,
  email: string
  icon: string
}
