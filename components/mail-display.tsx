"use client"

import {
  Archive,
  Bot,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Folder,
  Forward,
  Inbox,
  MoreVertical,
  Pencil,
  ReplyAll,
  Reply,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  Trash2,
} from "lucide-react"
import { format, formatDistanceToNow } from "date-fns"
import React, { useEffect, useState } from "react"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

import { Mail } from "@/lib/types"
import { EmailBody } from "@/components/email-body"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@neup/components/ui/dropdown-menu"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@neup/components/ui/avatar"
import { Button } from "@neup/components/ui/button"
import { Textarea } from "@neup/components/ui/textarea"
import { useToast } from "@neup/core/hooks/useToast"
import { sendEmail } from "@/app/actions"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@neup/components/ui/form"

interface MailDisplayProps {
  mail: Mail | null
  onEditDraft?: (mail: Mail) => void
}

const formSchema = z.object({
  body: z.string().min(1, { message: "Email body cannot be empty." }),
})
const basePath = process.env.NEXT_PUBLIC_APP_BASEPATH ?? ''

export function MailDisplay({ mail, onEditDraft }: MailDisplayProps) {
  const { toast } = useToast()
  const [summary, setSummary] = useState<{ mailId: string; text: string; spam: { likeliness: 'low' | 'mid' | 'high' } | null } | null>(null)
  const [summaryError, setSummaryError] = useState<string | null>(null)
  const [isSummarizing, setIsSummarizing] = useState(false)

  useEffect(() => {
    setSummary(null)
    setSummaryError(null)
    if (!mail) {
      setIsSummarizing(false)
      return
    }
    const selectedMail = mail
    if (selectedMail.folder === "drafts") {
      setIsSummarizing(false)
      return
    }
    let isCurrentMail = true
    setSummary(selectedMail.summary ? {
      mailId: selectedMail.id,
      text: selectedMail.summary,
      spam: selectedMail.spam ?? null,
    } : null)
    setIsSummarizing(true)
    const reviewInput = {
      id: selectedMail.id,
      subject: selectedMail.subject,
      body: selectedMail.text || selectedMail.body,
      senderAddress: selectedMail.email,
      recipientAddresses: selectedMail.recipients,
      sentAt: selectedMail.date,
      direction: selectedMail.direction,
    }
    async function reviewEmail() {
      const getPath = `${basePath}/bridge/api.v1/mails/${encodeURIComponent(selectedMail.id)}/summary`
      type ReviewResult = { summary: string | null; spam: { likeliness: 'low' | 'mid' | 'high' } | null; reviewComplete: boolean }
      let review: ReviewResult | null = null
      try {
        const savedResponse = await fetch(getPath)
        const savedPayload = await savedResponse.json() as { result?: ReviewResult }
        if (savedResponse.ok && savedPayload.result) review = savedPayload.result
      } catch {
        // Try generating the review when loading the saved result fails.
      }

      if (!review?.summary?.trim() || !review.reviewComplete) {
        if (isCurrentMail) setIsSummarizing(true)
        try {
          const response = await fetch(getPath, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(reviewInput),
          })
          const payload = await response.json() as { result?: ReviewResult; error?: { description?: string } }
          if (response.ok && payload.result) {
            review = payload.result
          } else {
            const retryResponse = await fetch(getPath)
            const retryPayload = await retryResponse.json() as { result?: ReviewResult }
            if (retryResponse.ok && retryPayload.result?.summary?.trim()) {
              review = retryPayload.result
            } else {
              throw new Error('Summary could not be generated.')
            }
          }
        } catch {
          if (isCurrentMail) setSummaryError('Summary could not be generated.')
        }
      }

      if (isCurrentMail && review?.summary?.trim()) {
        setSummary({ mailId: selectedMail.id, text: review.summary.trim(), spam: review.spam })
      }
      if (isCurrentMail) setIsSummarizing(false)
    }

    void reviewEmail()

    return () => {
      isCurrentMail = false
    }
  }, [mail?.id])

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      body: "",
    },
  })

  const { isSubmitting } = form.formState

  if (!mail) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
        No message selected
      </div>
    )
  }

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!mail) return

    const result = await sendEmail({
      to: mail.email,
      subject: `Re: ${mail.subject}`,
      body: values.body,
    })

    if (result.success) {
      toast({
        title: "Reply Sent!",
        description: "Your reply has been sent successfully.",
      })
      form.reset()
    } else {
      toast({
        variant: "destructive",
        title: "Failed to Send Reply",
        description: result.error || "An unknown error occurred.",
      })
    }
  }

  return (
    <div className="h-full overflow-y-auto bg-white">
      <div className="flex h-[72px] shrink-0 items-center border-b border-border/80 px-5 text-slate-600">
        <div className="flex items-center gap-3">
          <Button type="ghost" variant="tertiary" size="icon" disabled={!mail}>
            <Archive className="h-4 w-4" />
            <span className="sr-only">Archive</span>
          </Button>
          <Button type="ghost" variant="tertiary" size="icon" disabled={!mail}>
            <ShieldCheck className="h-4 w-4" />
            <span className="sr-only">Report spam</span>
          </Button>
          <Button type="ghost" variant="tertiary" size="icon" disabled={!mail}>
            <Trash2 className="h-4 w-4" />
            <span className="sr-only">Delete</span>
          </Button>
          <Button type="ghost" variant="tertiary" size="icon" disabled={!mail}>
            <Inbox className="h-4 w-4" />
            <span className="sr-only">Mark unread</span>
          </Button>
          <Button type="ghost" variant="tertiary" size="icon" disabled={!mail}>
            <Clock className="h-4 w-4" />
            <span className="sr-only">Snooze</span>
          </Button>
          <Button type="ghost" variant="tertiary" size="icon" disabled={!mail}>
            <Folder className="h-4 w-4" />
            <span className="sr-only">Move</span>
          </Button>
          <Button type="ghost" variant="tertiary" size="icon" disabled={!mail}>
            <Tag className="h-4 w-4" />
            <span className="sr-only">Label</span>
          </Button>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button type="ghost" variant="tertiary" size="icon" disabled={!mail} className="ml-auto">
              <MoreVertical className="h-4 w-4" />
              <span className="sr-only">More</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Mark as unread</DropdownMenuItem>
            <DropdownMenuItem>Star thread</DropdownMenuItem>
            <DropdownMenuItem>Add label</DropdownMenuItem>
            <DropdownMenuItem>Mute thread</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="px-7 py-7">
        <div className="mb-8 flex items-center gap-3">
          <h2 className="min-w-0 flex-1 truncate text-2xl font-bold tracking-normal text-slate-950">
            {mail.subject}
          </h2>
          <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            {mail.folder === "unaccepted" ? "Unaccepted" : mail.folder === "drafts" ? "Draft" : mail.direction === "outgoing" ? "Sent" : "Inbox"}
          </span>
          {mail.folder === "drafts" && onEditDraft && (
            <Button type="solid" variant="primary" size="sm" onClick={() => onEditDraft(mail)}>
              <Pencil className="mr-2 h-4 w-4" />
              Edit draft
            </Button>
          )}
          <Button type="ghost" variant="tertiary" size="icon" className="h-9 w-9 rounded-full">
            <Star className="h-5 w-5" />
            <span className="sr-only">Star thread</span>
          </Button>
          <Button type="ghost" variant="tertiary" size="icon" className="h-9 w-9 rounded-full">
            <ExternalLink className="h-5 w-5" />
            <span className="sr-only">Open in new window</span>
          </Button>
        </div>
        {mail.folder === "unaccepted" && (
          <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <p className="font-semibold">{mail.unacceptedDisposition === "reject" ? "Rejected" : "Quarantined"}</p>
            <p className="mt-1">{mail.unacceptedReason}</p>
          </div>
        )}
        <div className="flex items-start">
          <div className="flex min-w-0 items-start gap-4 text-sm">
            <Avatar className="h-10 w-10">
              {mail.senderImage && <AvatarImage src={mail.senderImage} alt={mail.name} />}
              <AvatarFallback className="bg-violet-500 font-semibold text-white">
                {getInitials(mail.name)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <div className="flex min-w-0 items-center gap-3">
                {mail.name && mail.name.toLowerCase() !== mail.email.toLowerCase() && (
                  <div className="max-w-64 truncate font-semibold text-slate-950" title={mail.name}>{mail.name}</div>
                )}
                <Link href={`/contacts/${encodeURIComponent(mail.email)}`} className="truncate text-sm text-slate-500 underline decoration-slate-300 underline-offset-2 hover:text-primary hover:decoration-primary">{mail.email}</Link>
              </div>
              <div className="group relative mt-1 w-fit text-sm text-slate-500">
                <span className="cursor-default">{mail.direction === "outgoing" ? `to ${mail.recipients.join(", ") || "recipient"}` : "to me"}</span>
                {mail.recipients.length > 0 && (
                  <>
                    <span aria-hidden="true" className="whitespace-pre"> </span>
                    <span aria-hidden="true" className="inline-block max-w-0 overflow-hidden whitespace-nowrap align-bottom opacity-0 transition-[max-width,opacity] duration-700 ease-out delay-[10000ms] group-hover:max-w-[32rem] group-hover:opacity-100 group-hover:delay-0">({mail.recipients.join(", ")})</span>
                  </>
                )}
              </div>
            </div>
          </div>
          {mail.date && (
            <time
              className="ml-auto shrink-0 pl-4 text-sm text-slate-500"
              dateTime={mail.date}
              title={format(new Date(mail.date), "PPpp")}
            >
              {formatDistanceToNow(new Date(mail.date), { addSuffix: true })}
            </time>
          )}
        </div>
        {mail.folder !== "drafts" && <EmailSummaryCard
          summary={summary?.mailId === mail.id ? summary.text : null}
          spam={summary?.mailId === mail.id ? summary.spam : null}
          isLoading={isSummarizing || (summary?.mailId !== mail.id && !summaryError)}
        />}
        <EmailBody body={mail.body} />
        {mail.attachments.length > 0 && (
          <div className="border-t border-border/80 py-7">
            <div className="flex items-center gap-2 text-sm">
              <span className="font-semibold text-slate-900">{mail.attachments.length} {mail.attachments.length === 1 ? "Attachment" : "Attachments"}</span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-500">Scanned by neup.email</span>
              <ShieldCheck className="h-4 w-4 text-slate-400" />
            </div>
            <div className="mt-5 grid max-w-2xl gap-3 sm:grid-cols-2">
              {mail.attachments.map((attachment, index) => (
                <AttachmentCard key={getAttachmentName(attachment, index)} attachment={attachment} index={index} />
              ))}
            </div>
          </div>
        )}
        <div className="pb-7">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <Button htmlType="button" type="outlined" variant="primary" className="rounded-full">
                  <Reply className="mr-2 h-4 w-4" />
                  Reply
                </Button>
                {mail.recipients.length > 1 && (
                  <Button htmlType="button" type="outlined" variant="primary" className="rounded-full">
                    <ReplyAll className="mr-2 h-4 w-4" />
                    Reply all
                  </Button>
                )}
                <Button htmlType="button" type="outlined" variant="primary" className="rounded-full">
                  <Forward className="mr-2 h-4 w-4" />
                  Forward
                </Button>
              </div>
              <FormField
                control={form.control}
                name="body"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Textarea
                        className="min-h-24 rounded-xl p-4"
                        placeholder={`Reply to ${mail.name}...`}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600">
                  <Bot className="h-4 w-4 text-primary" />
                  <span>Hello there, I am Neup.AI, you're assistant.</span>
                </div>
                <Button
                  htmlType="submit"
                  size="sm"
                  className="ml-auto rounded-full px-5"
                  disabled={isSubmitting || !form.formState.isValid}
                >
                  {isSubmitting ? "Sending..." : "Send"}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  )
}

// EmailSummaryCard displays the generated summary immediately before the message body.
function EmailSummaryCard({
  summary,
  spam,
  isLoading,
}: {
  summary: string | null
  spam: { likeliness: 'low' | 'mid' | 'high' } | null
  isLoading: boolean
}) {
  const colorClasses = spam?.likeliness === 'low'
    ? { section: 'border-amber-200 bg-amber-50/80', icon: 'text-amber-600', text: 'text-amber-900' }
    : spam?.likeliness === 'mid'
      ? { section: 'border-orange-200 bg-orange-50/80', icon: 'text-orange-600', text: 'text-orange-900' }
      : spam?.likeliness === 'high'
        ? { section: 'border-red-200 bg-red-50/80', icon: 'text-red-600', text: 'text-red-900' }
        : { section: 'border-violet-200 bg-violet-50/70', icon: 'text-violet-600', text: 'text-slate-700' }
  return (
    <section aria-label="Email summary" aria-busy={isLoading} className={`my-7 rounded-2xl border p-5 ${isLoading ? 'border-slate-800 bg-slate-950' : colorClasses.section}`}>
      {isLoading ? (
        <div role="status" aria-label="Loading email summary" className="animate-pulse space-y-3">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded bg-slate-700" />
            <div className="h-3 w-24 rounded bg-slate-700" />
          </div>
          <div className="h-3 w-full rounded bg-slate-800" />
          <div className="h-3 w-11/12 rounded bg-slate-800" />
          <div className="h-3 w-2/3 rounded bg-slate-800" />
        </div>
      ) : summary ? (
        <p className={`w-full text-sm leading-6 ${colorClasses.text}`}>
          <span className={`float-left mr-2 mt-1 h-4 w-4 ${isLoading ? 'animate-pulse' : ''}`} aria-hidden="true">
            <Sparkles className={`h-4 w-4 ${colorClasses.icon}`} />
          </span>
          <span className="whitespace-pre-wrap">{summary}</span>
          {spam && <span className={`ml-2 inline-flex rounded-full bg-white/70 px-2 py-0.5 text-xs font-semibold capitalize ${colorClasses.icon}`}>{spam.likeliness} scam chances</span>}
        </p>
      ) : (
        <p aria-live="polite" className="text-sm leading-6 text-slate-600">
          <span className={`float-left mr-2 mt-1 h-4 w-4 ${isLoading ? 'animate-pulse' : ''}`} aria-hidden="true">
            <Sparkles className={`h-4 w-4 ${colorClasses.icon}`} />
          </span>
          Summary could not be generated.
        </p>
      )}
    </section>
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

// AttachmentCard shows metadata for an attachment when available.
function AttachmentCard({ attachment, index }: { attachment: unknown; index: number }) {
  const name = getAttachmentName(attachment, index)
  const size = attachment && typeof attachment === "object" && "size" in attachment && typeof attachment.size === "number"
    ? `${(attachment.size / 1024).toFixed(1)} KB`
    : null
  return (
    <div className="flex min-w-0 items-center gap-4 rounded-lg border border-border bg-white p-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-slate-100 text-slate-600">
        <FileText className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-semibold text-slate-950" title={name}>{name}</div>
        {size && <div className="mt-1 text-xs text-slate-500">{size}</div>}
      </div>
    </div>
  )
}

// getAttachmentName reads a filename from attachment metadata with a stable fallback.
function getAttachmentName(attachment: unknown, index: number): string {
  if (attachment && typeof attachment === "object" && "filename" in attachment && typeof attachment.filename === "string") return attachment.filename
  if (attachment && typeof attachment === "object" && "name" in attachment && typeof attachment.name === "string") return attachment.name
  return `Attachment ${index + 1}`
}
