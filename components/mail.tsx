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
  Settings,
  SlidersHorizontal,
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@neup/components/ui/tabs"
import { TooltipProvider } from "@neup/components/ui/tooltip"
import { Button } from "@neup/components/ui/button"
import { UserNav } from "@/components/user-nav"

interface MailProps {
  accounts: Account[]
  activeAccount?: Account
  mails: MailType[]
  defaultLayout: number[] | undefined
  defaultCollapsed: boolean | undefined
  navCollapsedSize: number
}

export function Mail({
  accounts,
  activeAccount,
  mails,
  defaultLayout = [22, 20, 58],
  defaultCollapsed = false,
  navCollapsedSize,
}: MailProps) {
  const [isCollapsed, setIsCollapsed] = React.useState(defaultCollapsed)
  const [mail] = useMail()
  const searchInputRef = React.useRef<HTMLInputElement>(null)

  const unreadCount = React.useMemo(() => mails.filter((item) => !item.read).length, [mails])
  const updatesCount = React.useMemo(() => mails.filter((m) => m.labels.includes("updates")).length, [mails])
  const promotionsCount = React.useMemo(() => mails.filter((m) => m.labels.includes("promotions")).length, [mails])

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
                  <img src="/logo.png" alt="Neup.Mail" className="h-full w-full object-contain" />
                </div>
                <div className="text-xl font-bold leading-none tracking-normal text-slate-950">
                  Neup<span className="text-primary">.Mail</span>
                </div>
              </div>
            </div>
            <form action="/search" className="absolute left-1/2 w-full max-w-[420px] -translate-x-1/2">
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
              <Button asChild type="ghost" variant="tertiary" size="icon" className="h-10 w-10 rounded-full">
                <Link href="/manage" aria-label="Manage mail">
                  <SlidersHorizontal className="h-5 w-5" />
                  <span className="sr-only">Manage mail</span>
                </Link>
              </Button>
              <Button asChild type="ghost" variant="tertiary" size="icon" className="h-10 w-10 rounded-full">
                <Link href="/settings">
                  <Settings className="h-5 w-5" />
                  <span className="sr-only">Settings</span>
                </Link>
              </Button>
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
              <MailCompose isCollapsed={isCollapsed} />
            </div>
            <MailNav
              isCollapsed={isCollapsed}
              showHeader={false}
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
                  label: "3",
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
                  title: "Spam",
                  label: "7",
                  icon: ArchiveX,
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
            <MailNav
              isCollapsed={isCollapsed}
              showHeader={false}
              sectionTitle="Folders"
              links={[
                {
                  title: "Work",
                  label: "",
                  icon: File,
                  variant: "ghost",
                },
                {
                  title: "Personal",
                  label: "",
                  icon: File,
                  variant: "ghost",
                },
                {
                  title: "Invoices",
                  label: "",
                  icon: File,
                  variant: "ghost",
                },
                {
                  title: "Newsletters",
                  label: "",
                  icon: File,
                  variant: "ghost",
                },
              ]}
            />
            {!isCollapsed && (
              <div className="mt-auto p-4">
                <div className="rounded-lg border border-border bg-white p-4 text-sm shadow-sm">
                  <div className="font-medium text-slate-700">Storage</div>
                  <div className="mt-3 text-xs text-slate-500">2.45 GB of 10 GB used</div>
                  <div className="mt-4 h-2 rounded-full bg-slate-200">
                    <div className="h-2 w-[25%] rounded-full bg-primary" />
                  </div>
                  <a href="#" className="mt-5 block text-sm font-medium text-primary">
                    Manage storage
                  </a>
                </div>
              </div>
            )}
          </ResizablePanel>
          <ResizableHandle className="w-px bg-border/70" />
          <ResizablePanel defaultSize={defaultLayout[1] + defaultLayout[2]} minSize={60}>
            <div className="flex h-full flex-col bg-white">
              <ResizablePanelGroup direction="horizontal" className="min-h-0 flex-1">
                <ResizablePanel defaultSize={defaultLayout[1]} minSize={18} maxSize={32} className="min-w-0 overflow-hidden">
                  <Tabs defaultValue="primary" className="flex h-full min-w-0 flex-col overflow-hidden">
                    <TabsList className="grid h-[72px] shrink-0 grid-cols-3 rounded-none border-b border-border/80 bg-white p-0">
                      <TabsTrigger
                        value="primary"
                        className="h-full rounded-none border-b-2 border-transparent text-sm font-semibold text-slate-600 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none"
                      >
                        <Inbox className="mr-2 h-4 w-4" />
                        Primary
                      </TabsTrigger>
                      <TabsTrigger
                        value="promotions"
                        className="h-full rounded-none border-b-2 border-transparent text-sm font-semibold text-slate-600 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none"
                      >
                        <Tag className="mr-2 h-4 w-4" />
                        Promotions
                        {!!promotionsCount && (
                          <span className="ml-2 rounded-md bg-emerald-100 px-2 py-0.5 text-xs text-emerald-700">
                            {promotionsCount} new
                          </span>
                        )}
                      </TabsTrigger>
                      <TabsTrigger
                        value="updates"
                        className="h-full rounded-none border-b-2 border-transparent text-sm font-semibold text-slate-600 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none"
                      >
                        <AlertCircle className="mr-2 h-4 w-4" />
                        Updates
                        {!!updatesCount && (
                          <span className="ml-2 rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                            {updatesCount}
                          </span>
                        )}
                      </TabsTrigger>
                    </TabsList>
                    <div className="flex h-16 shrink-0 items-center border-b border-border/70 px-4 text-slate-500">
                      <div className="flex items-center gap-2">
                        <Button type="ghost" variant="tertiary" size="icon" className="h-9 w-9 rounded-full">
                          <CheckCircle2 className="h-4 w-4" />
                          <span className="sr-only">Select messages</span>
                        </Button>
                        <ChevronDown className="h-4 w-4" />
                        <Button type="ghost" variant="tertiary" size="icon" className="h-9 w-9 rounded-full">
                          <RefreshCw className="h-4 w-4" />
                          <span className="sr-only">Refresh</span>
                        </Button>
                        <Button type="ghost" variant="tertiary" size="icon" className="h-9 w-9 rounded-full">
                          <SlidersHorizontal className="h-4 w-4" />
                          <span className="sr-only">Filter</span>
                        </Button>
                      </div>
                      <div className="ml-auto text-sm text-slate-500">1-50 of {mails.length}</div>
                    </div>
                    <TabsContent value="primary" className="m-0 min-h-0 min-w-0 flex-1 overflow-hidden">
                      <MailList items={mails} />
                    </TabsContent>
                    <TabsContent value="promotions" className="m-0 min-h-0 min-w-0 flex-1 overflow-hidden">
                      <MailList items={mails.filter((item) => item.labels.includes("promotions"))} />
                    </TabsContent>
                    <TabsContent value="updates" className="m-0 min-h-0 min-w-0 flex-1 overflow-hidden">
                      <MailList items={mails.filter((item) => item.labels.includes("updates"))} />
                    </TabsContent>
                  </Tabs>
                </ResizablePanel>
                <ResizableHandle className="w-px bg-border/70" />
                <ResizablePanel defaultSize={defaultLayout[2]} minSize={38}>
                  <MailDisplay
                    mail={mails.find((item) => item.id === mail.selected) || null}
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
