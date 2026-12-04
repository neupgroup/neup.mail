"use client"

import { format, formatDistanceToNow, isThisYear, isToday, isYesterday } from "date-fns"
import { Paperclip, Star } from "lucide-react"

import { cn } from "@/lib/utils"
import { ScrollArea } from "@neup/components/ui/scroll-area"
import { useMail } from "@/hooks/use-mail"
import { useEffect, useState } from "react"
import type { Mail } from "@/lib/types"
import { Avatar, AvatarFallback } from "@neup/components/ui/avatar"
import { updateMessageReadStatus } from "@/app/actions"

interface MailListProps {
  items: Mail[]
}

export function MailList({ items }: MailListProps) {
  const [mail, setMail] = useMail()
  const [openedMessageIds, setOpenedMessageIds] = useState<Set<string>>(() => new Set())

  useEffect(() => {
    function handleMailArrowNavigation(event: KeyboardEvent) {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return
      const target = event.target
      if (!(target instanceof Element) || !target.closest("[data-mail-list]") || !target.closest("[data-mail-id]")) return
      if (target instanceof HTMLElement && target.closest("input, textarea, select, [contenteditable='true']")) return
      if (!items.length) return

      event.preventDefault()
      const selectedIndex = items.findIndex((item) => item.id === mail.selected)
      const nextIndex = selectedIndex < 0
        ? 0
        : Math.max(0, Math.min(items.length - 1, selectedIndex + (event.key === "ArrowDown" ? 1 : -1)))
      const nextMail = items[nextIndex]
      setMail((current) => ({ ...current, selected: nextMail.id }))
      document.querySelector<HTMLButtonElement>(`[data-mail-id="${CSS.escape(nextMail.id)}"]`)?.scrollIntoView({ block: "nearest" })
      if (!nextMail.read) {
        setOpenedMessageIds((current) => new Set(current).add(nextMail.id))
        void updateMessageReadStatus({ id: nextMail.id, read: true })
      }
    }

    window.addEventListener("keydown", handleMailArrowNavigation)
    return () => window.removeEventListener("keydown", handleMailArrowNavigation)
  }, [items, mail.selected, setMail])

  return (
    <ScrollArea data-mail-list className="h-full min-w-0 w-full max-w-full overflow-hidden">
      <div className="flex w-full min-w-0 max-w-full flex-col overflow-hidden">
        {items.map((item) => (
          <button
            key={item.id}
            data-mail-id={item.id}
            className={cn(
              "group flex w-full min-w-0 max-w-full min-h-[60px] items-center gap-2 overflow-hidden border-b border-border/70 px-3 py-2 text-left transition-colors hover:bg-slate-50",
              mail.selected === item.id && "bg-primary/5 shadow-[inset_4px_0_0_hsl(var(--primary))]"
            )}
            onClick={() => {
              setMail({
                ...mail,
                selected: item.id,
              })
              if (!item.read) {
                setOpenedMessageIds((current) => new Set(current).add(item.id))
                void updateMessageReadStatus({ id: item.id, read: true })
              }
            }}
          >
            <Avatar className="h-8 w-8 shrink-0">
              <AvatarFallback className={cn("font-semibold text-white", avatarTone(item.name))}>
                {getInitials(item.name)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1 overflow-hidden">
              <div className="flex min-w-0 items-start gap-3">
                <div className="min-w-0 flex-1">
                  <div
                    className="block w-full min-w-0 overflow-hidden text-ellipsis whitespace-nowrap text-sm font-normal text-slate-700"
                    title={getSenderLabel(item.name, item.email)}
                  >
                    {getSenderLabel(item.name, item.email)}
                  </div>
                  <div
                    className="mt-1 block w-full min-w-0 overflow-hidden text-ellipsis whitespace-nowrap text-sm font-semibold text-slate-900"
                    title={item.subject}
                  >
                    {item.subject}
                  </div>
                </div>
                <div className="flex w-12 shrink-0 flex-col items-end gap-1 overflow-hidden text-xs">
                  <span className="max-w-full truncate text-slate-500">{formatMailDate(item.date)}</span>
                  <span className={cn("font-medium", item.read || openedMessageIds.has(item.id) ? "text-slate-400" : "text-primary")}>
                    {item.read || openedMessageIds.has(item.id) ? "Read" : "Unread"}
                  </span>
                </div>
              </div>
            </div>
            {item.labels.includes("updates") && (
              <Paperclip className="h-4 w-4 shrink-0 text-slate-400" />
            )}
            <Star className="h-5 w-5 shrink-0 text-slate-400 transition-colors group-hover:text-amber-400" />
          </button>
        ))}
      </div>
    </ScrollArea>
  )
}

// getSenderLabel prefers a display name and falls back to the email address.
function getSenderLabel(name: string, email: string): string {
  const displayName = name.trim()
  return displayName && displayName.toLowerCase() !== email.trim().toLowerCase()
    ? displayName
    : email
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((chunk) => chunk[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

function avatarTone(seed: string) {
  const tones = [
    "bg-violet-500",
    "bg-emerald-400",
    "bg-sky-500",
    "bg-rose-500",
    "bg-orange-500",
  ]
  return tones[seed.length % tones.length]
}

function formatMailDate(date: string) {
  const value = new Date(date)

  if (isToday(value)) {
    return format(value, "p")
  }

  if (isYesterday(value)) {
    return "Yesterday"
  }

  if (isThisYear(value)) {
    return formatDistanceToNow(value, { addSuffix: true })
  }

  return format(value, "MMM d")
}
