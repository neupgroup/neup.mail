import { cookies } from "next/headers"

import { Mail } from "@/components/mail"
import { getAccounts, getMails } from "@/services/mail"

export default async function MailPage() {
  const layout = cookies().get("react-resizable-panels:layout")
  const collapsed = cookies().get("react-resizable-panels:collapsed")

  const defaultLayout = layout ? JSON.parse(layout.value) : undefined
  const defaultCollapsed = collapsed ? JSON.parse(collapsed.value) : undefined

  const accounts = await getAccounts()
  const mails = await getMails()

  return (
    <div className="h-screen w-screen overflow-hidden">
      <Mail
        accounts={accounts}
        mails={mails}
        defaultLayout={defaultLayout}
        defaultCollapsed={defaultCollapsed}
        navCollapsedSize={4}
      />
    </div>
  )
}
