"use client"

import { format, formatDistanceToNow, isThisYear, isToday, isYesterday } from "date-fns"
import { Paperclip, Star } from "lucide-react"

import { cn } from "@/lib/utils"
import { ScrollArea } from "@neup/components/ui/scroll-area"
import { useMail } from "@/hooks/use-mail"
import { useState } from "react"
import type { Mail } from "@/lib/types"
import { getMailPreview } from "@/lib/mail-content"
import { Avatar, AvatarFallback } from "@neup/components/ui/avatar"
import { updateMessageReadStatus } from "@/app/actions"

interface MailListProps {
  items: Mail[]
}

export function MailList({ items }: MailListProps) {
  const [mail, setMail] = useMail()
  const [openedMessageIds, setOpenedMessageIds] = useState<Set<string>>(() => new Set())

  return (
    <ScrollArea className="h-full min-w-0 w-full max-w-full overflow-hidden">
      <div className="flex w-full min-w-0 max-w-full flex-col overflow-hidden">
        {items.map((item) => (
          <button
            key={item.id}
            className={cn(
              "group flex w-full min-w-0 max-w-full min-h-[104px] items-center gap-3 overflow-hidden border-b border-border/70 px-4 py-4 text-left transition-colors hover:bg-slate-50",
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
            <Avatar className="h-10 w-10 shrink-0">
              <AvatarFallback className={cn("font-semibold text-white", avatarTone(item.name))}>
                {getInitials(item.name)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1 overflow-hidden">
              <div className="flex min-w-0 items-start gap-3">
                <div className="min-w-0 flex-1">
                  <div
                    className="block w-full min-w-0 overflow-hidden text-ellipsis whitespace-nowrap text-sm font-semibold text-slate-950"
                    title={item.name}
                  >
                    {item.name}
                  </div>
                  <div
                    className="block w-full min-w-0 overflow-hidden text-ellipsis whitespace-nowrap text-xs text-slate-500"
                    title={item.email}
                  >
                    {item.email}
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
              <div
                className="mt-1 block w-full min-w-0 overflow-hidden text-ellipsis whitespace-nowrap text-sm text-slate-500"
                title={getMailPreview(item.text || item.body)}
              >
                {getMailPreview(item.text || item.body)}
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
