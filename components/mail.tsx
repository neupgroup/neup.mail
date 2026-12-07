"use client"

import * as React from "react"
import Link from "next/link"
import {
  AlertCircle,
  Archive,
  ArchiveX,
  CheckCircle2,
  ChevronDown,
  Clock,
  File,
  Inbox,
  Menu,
  RefreshCw,
  Search,
  Send,
  ShieldAlert,
  Tag,
  Trash2,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Account, Mail as MailType } from "@/lib/types"
import { useMail } from "@/hooks/use-mail"
import { MailDisplay } from "@/components/mail-display"
import { MailList } from "@/components/mail-list"
import { MailNav } from "@/components/mail-nav"
import { MailCompose } from "@/components/mail-compose"
import {
  Panel as ResizablePanel,
  PanelGroup as ResizablePanelGroup,
  PanelResizeHandle as ResizableHandle,
} from "react-resizable-panels"
import { Input } from "@neup/components/ui/input"
import { TooltipProvider } from "@neup/components/ui/tooltip"
import { Button } from "@neup/components/ui/button"
import { UserNav } from "@/components/user-nav"
import { ScrollArea } from "@neup/components/ui/scroll-area"

const basePath = process.env.NEXT_PUBLIC_APP_BASEPATH ?? ''

interface MailProps {
  activeAccount?: Account
  mails: MailType[]
  selectedMailId?: string
  defaultLayout: number[] | undefined
  defaultCollapsed: boolean | undefined
  navCollapsedSize: number
}

export function Mail({
  activeAccount,
  mails,
  selectedMailId,
  defaultLayout = [22, 20, 58],
  defaultCollapsed = false,
  navCollapsedSize,
}: MailProps) {
  const [isCollapsed, setIsCollapsed] = React.useState(defaultCollapsed)
  const [activeCategory, setActiveCategory] = React.useState("primary")
  const [activeFolder, setActiveFolder] = React.useState("Inbox")
  const [editingDraft, setEditingDraft] = React.useState<MailType | null>(null)
  const [mail, setMail] = useMail()
  const searchInputRef = React.useRef<HTMLInputElement>(null)

  const standardMails = React.useMemo(() => mails.filter((item) => item.folder !== "unaccepted"), [mails])
  const unacceptedMails = React.useMemo(() => mails.filter((item) => item.folder === "unaccepted"), [mails])
  const inboxMails = React.useMemo(
    () => standardMails.filter((item) => item.direction !== "outgoing" && item.spam == null),
    [standardMails],
  )
  const scamMails = React.useMemo(
    () => standardMails.filter((item) => item.direction !== "outgoing" && item.spam != null),
    [standardMails],
  )
  const draftMails = React.useMemo(() => standardMails.filter((item) => item.folder === "drafts"), [standardMails])
  const sentMails = React.useMemo(() => standardMails.filter((item) => item.direction === "outgoing" && item.folder !== "drafts"), [standardMails])
  const folderMails = activeFolder === "Sent" ? sentMails : activeFolder === "Drafts" ? draftMails : activeFolder === "Scam" ? scamMails : activeFolder === "Unaccepted" ? unacceptedMails : activeFolder === "All Mail" ? standardMails : inboxMails
  const unreadCount = React.useMemo(() => inboxMails.filter((item) => !item.read).length, [inboxMails])
  const updatesCount = React.useMemo(() => inboxMails.filter((m) => m.labels.includes("updates")).length, [inboxMails])
  const promotionsCount = React.useMemo(() => inboxMails.filter((m) => m.labels.includes("promotions")).length, [inboxMails])

  // Keep the selected message state synchronized with the current mail route.
  React.useEffect(() => {
    setMail((current) => ({ ...current, selected: selectedMailId ?? null }))
  }, [selectedMailId, setMail])

  // Read and update the selected category in the current page URL.
  React.useEffect(() => {
    function syncCategoryFromUrl() {
      const tab = new URLSearchParams(window.location.search).get("tab")
      if (tab === "primary" || tab === "promotions" || tab === "updates") {
        setActiveCategory(tab)
      }
    }

    syncCategoryFromUrl()
    window.addEventListener("popstate", syncCategoryFromUrl)
    return () => window.removeEventListener("popstate", syncCategoryFromUrl)
  }, [])

  // Keep the URL shareable while leaving the tab parameter off the all-mail view.
  function selectCategory(category: string) {
    setActiveCategory(category)
    const url = new URL(window.location.href)
    if (category === "all") {
      url.searchParams.delete("tab")
    } else {
      url.searchParams.set("tab", category)
    }
    window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`)
  }

  React.useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== "k" || (!event.metaKey && !event.ctrlKey)) {
        return
      }

      event.preventDefault()
      searchInputRef.current?.focus()
      searchInputRef.current?.select()
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  return (
    <TooltipProvider delayDuration={0}>
      <div className="flex h-full max-h-screen flex-col overflow-hidden bg-white">
        <header className="relative z-10 h-16 shrink-0 border-b border-border/80 px-6 shadow-md shadow-slate-200/70">
          <div className="mx-auto flex h-full w-full max-w-7xl items-center gap-4">
            <div className="flex min-w-0 flex-1 items-center gap-4">
              <Button type="ghost" variant="tertiary" size="icon" className="h-10 w-10 text-slate-500 lg:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open menu</span>
              </Button>
              <div className="flex shrink-0 items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg bg-white shadow-sm shadow-slate-200">
                  <img src={`${basePath}/logo.png`} alt="Neup.Mail" className="h-full w-full object-contain" />
                </div>
                <div className="text-xl font-bold leading-none tracking-normal text-slate-950">
                  Neup<span className="text-primary">.Mail</span>
                </div>
              </div>
            </div>
            <form action={`${basePath}/search`} className="absolute left-1/2 w-full max-w-[420px] -translate-x-1/2">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <Input
                  ref={searchInputRef}
                  name="query"
                  placeholder="Search emails..."
                  className="h-12 rounded-xl border-border/80 bg-slate-50/80 pl-12 pr-20 text-sm shadow-inner shadow-slate-200/40"
                />
                <div className="absolute right-3 top-1/2 hidden -translate-y-1/2 items-center gap-1 rounded-md border border-border bg-white px-2 py-1 text-xs text-slate-400 shadow-sm sm:flex">
                  <span>⌘</span>
                  <span>K</span>
                </div>
              </div>
            </form>
            <div className="ml-auto flex items-center gap-2 text-slate-600">
              <UserNav account={activeAccount} />
            </div>
          </div>
        </header>
        <ResizablePanelGroup
          direction="horizontal"
          onLayout={(sizes: number[]) => {
            document.cookie = `react-resizable-panels:layout=${JSON.stringify(
              sizes
            )}`
          }}
          className="flex h-full min-h-0 w-full flex-1 items-stretch bg-white data-[panel-group-direction=vertical]:flex-col"
        >
          <ResizablePanel
            defaultSize={defaultLayout[0]}
            collapsedSize={navCollapsedSize}
            collapsible={true}
            minSize={16}
            maxSize={24}
            onCollapse={() => {
              setIsCollapsed(true)
              document.cookie = `react-resizable-panels:collapsed=${JSON.stringify(
                true
              )}`
            }}
            onExpand={() => {
              setIsCollapsed(false)
              document.cookie = `react-resizable-panels:collapsed=${JSON.stringify(
                false
              )}`
            }}
            className={cn(
              "flex flex-col bg-white",
              isCollapsed &&
                "min-w-[56px] transition-all duration-300 ease-in-out"
            )}
          >
            <div className={cn("px-4 py-4", isCollapsed && "flex justify-center px-0")}>
              <MailCompose isCollapsed={isCollapsed} draft={editingDraft} onDraftSaved={() => setEditingDraft(null)} />
            </div>
            <MailNav
              isCollapsed={isCollapsed}
              showHeader={false}
              activeFolder={activeFolder}
              onSelectFolder={(folder) => {
                setActiveFolder(folder)
                setActiveCategory("primary")
              }}
              links={[
                {
                  title: "Inbox",
                  label: unreadCount ? unreadCount.toString() : "",
                  icon: Inbox,
                  variant: "default",
                },
                {
                  title: "Starred",
                  label: "",
                  icon: CheckCircle2,
                  variant: "ghost",
                },
                {
                  title: "Snoozed",
                  label: "",
                  icon: Clock,
                  variant: "ghost",
                },
                {
                  title: "Sent",
                  label: "",
                  icon: Send,
                  variant: "ghost",
                },
                {
                  title: "Drafts",
                  label: "",
                  icon: File,
                  variant: "ghost",
                },
                {
                  title: "All Mail",
                  label: "",
                  icon: Archive,
                  variant: "ghost",
                },
                {
                  title: "Scam",
                  label: "",
                  icon: ArchiveX,
                  variant: "ghost",
                },
                {
                  title: "Unaccepted",
                  label: unacceptedMails.length ? unacceptedMails.length.toString() : "",
                  icon: ShieldAlert,
                  variant: "ghost",
                },
                {
                  title: "Trash",
                  label: "",
                  icon: Trash2,
                  variant: "ghost",
                },
              ]}
            />
          </ResizablePanel>
          <ResizableHandle className="w-px bg-border/70" />
          <ResizablePanel defaultSize={defaultLayout[1] + defaultLayout[2]} minSize={60}>
            <div className="flex h-full flex-col bg-white">
              <ResizablePanelGroup direction="horizontal" className="min-h-0 flex-1">
                <ResizablePanel defaultSize={defaultLayout[1]} minSize={18} maxSize={32} className="min-w-0 overflow-hidden">
                  <ScrollArea data-mail-list className="h-full min-w-0 w-full max-w-full overflow-hidden">
                    <div className="flex min-h-full min-w-0 flex-col overflow-hidden">
                    {activeFolder === "Inbox" && <div className="flex h-[72px] shrink-0 items-center gap-2 bg-white px-4" role="group" aria-label="Mail categories">
                      <button type="button" onClick={() => selectCategory("primary")} aria-pressed={activeCategory === "primary"} className={cn("inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors", activeCategory === "primary" ? "border-primary/20 bg-primary/10 text-primary" : "border-border bg-white text-slate-600 hover:bg-slate-50")}>
                        <Inbox className="h-4 w-4" />Primary
                      </button>
                      <button type="button" onClick={() => selectCategory("promotions")} aria-pressed={activeCategory === "promotions"} className={cn("inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors", activeCategory === "promotions" ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-border bg-white text-slate-600 hover:bg-slate-50")}>
                        <Tag className="h-4 w-4" />Promotions
                        {!!promotionsCount && <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs text-emerald-700">{promotionsCount}</span>}
                      </button>
                      <button type="button" onClick={() => selectCategory("updates")} aria-pressed={activeCategory === "updates"} className={cn("inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors", activeCategory === "updates" ? "border-slate-300 bg-slate-100 text-slate-700" : "border-border bg-white text-slate-600 hover:bg-slate-50")}>
                        <AlertCircle className="h-4 w-4" />Updates
                        {!!updatesCount && <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{updatesCount}</span>}
                      </button>
                    </div>}
                    <div className="min-w-0 flex-1 overflow-hidden">
                      {activeCategory === "primary" && <MailList items={folderMails} />}
                      {activeFolder === "Inbox" && activeCategory === "promotions" && <MailList items={inboxMails.filter((item) => item.labels.includes("promotions"))} />}
                      {activeFolder === "Inbox" && activeCategory === "updates" && <MailList items={inboxMails.filter((item) => item.labels.includes("updates"))} />}
                    </div>
                    </div>
                  </ScrollArea>
                </ResizablePanel>
                <ResizableHandle className="w-px bg-border/70" />
                <ResizablePanel defaultSize={defaultLayout[2]} minSize={38}>
                  <MailDisplay
                    mail={mails.find((item) => item.id === (selectedMailId ?? mail.selected)) || null}
                    onEditDraft={setEditingDraft}
                  />
                </ResizablePanel>
              </ResizablePanelGroup>
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </TooltipProvider>
  )
}
