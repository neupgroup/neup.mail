import { cookies } from "next/headers"
import { getMails } from "@/services/mail"
import { useAccount } from "@/services/account"
import { Mail } from "@/components/mail"

export default async function MailPage() {
  const cookieStore = await cookies()
  const layout = cookieStore.get("react-resizable-panels:layout")
  const collapsed = cookieStore.get("react-resizable-panels:collapsed")
  const authAccount = cookieStore.get("auth")

  const defaultLayout = layout ? JSON.parse(layout.value) : undefined
  const defaultCollapsed = collapsed ? JSON.parse(collapsed.value) : undefined

  const [activeAccount, mails] = await Promise.all([
    useAccount(authAccount?.value),
    getMails(),
  ])

  return (
    <div className="h-screen w-screen overflow-hidden bg-white">
      <Mail
        activeAccount={activeAccount ? {
          name: activeAccount.displayName,
          email: activeAccount.neupid,
          icon: activeAccount.displayImage ?? "",
        } : undefined}
        mails={mails}
        defaultLayout={defaultLayout}
        defaultCollapsed={defaultCollapsed}
        navCollapsedSize={3}
      />
    </div>
  )
}
