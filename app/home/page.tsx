import { cookies } from "next/headers"
import { getMails } from "@/services/mail"
import { useAccount } from "@/services/account"
import { Mail } from "@/components/mail"

type HomePageProps = { selectedMailId?: string };

// HomePage renders the shared inbox and optionally opens a mail from its route.
export async function HomePage({ selectedMailId }: HomePageProps) {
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
        selectedMailId={selectedMailId}
        defaultLayout={defaultLayout}
        defaultCollapsed={defaultCollapsed}
        navCollapsedSize={3}
      />
    </div>
  )
}

// RootPage renders the unselected inbox at the home route.
export default function RootPage() {
  return <HomePage />
}
