import { cookies } from "next/headers"
import { getAccounts, getMails } from "@/services/mail"
import { Mail } from "@/components/mail"

export default async function MailPage() {
  const cookieStore = await cookies()
  const layout = cookieStore.get("react-resizable-panels:layout")
  const collapsed = cookieStore.get("react-resizable-panels:collapsed")

  const defaultLayout = layout ? JSON.parse(layout.value) : undefined
  const defaultCollapsed = collapsed ? JSON.parse(collapsed.value) : undefined

  const accounts = await getAccounts()
  const mails = await getMails()

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#eef1f5] p-2">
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
