"use client"

import {
  Archive,
  Clock,
  Download,
  ExternalLink,
  FileText,
  Folder,
  Forward,
  Inbox,
  MoreVertical,
  ReplyAll,
  Reply,
  ShieldCheck,
  Star,
  Tag,
  Trash2,
} from "lucide-react"
import { format } from "date-fns"
import React, { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

import { Mail } from "@/lib/types"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { getSmartReplySuggestions } from "@/ai/flows/smart-reply-suggestions"
import { Skeleton } from "./ui/skeleton"
import { useToast } from "@/hooks/use-toast"
import { sendEmail } from "@/app/actions"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form"

interface MailDisplayProps {
  mail: Mail | null
}

const formSchema = z.object({
  body: z.string().min(1, { message: "Email body cannot be empty." }),
})

export function MailDisplay({ mail }: MailDisplayProps) {
  const { toast } = useToast()
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      body: "",
    },
  })

  const { isSubmitting } = form.formState

  useEffect(() => {
    if (mail) {
      form.reset({ body: "" });
      setIsLoadingSuggestions(true)
      setSuggestions([])
      getSmartReplySuggestions({ emailContent: mail.body })
        .then((output) => {
          setSuggestions(output.suggestions || [])
        })
        .catch((error) => {
          console.error("Error fetching smart replies:", error)
          setSuggestions([])
        })
        .finally(() => {
          setIsLoadingSuggestions(false)
        })
    }
  }, [mail, form])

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
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-[72px] shrink-0 items-center border-b border-border/80 px-5 text-slate-600">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" disabled={!mail}>
            <Archive className="h-4 w-4" />
            <span className="sr-only">Archive</span>
          </Button>
          <Button variant="ghost" size="icon" disabled={!mail}>
            <ShieldCheck className="h-4 w-4" />
            <span className="sr-only">Report spam</span>
          </Button>
          <Button variant="ghost" size="icon" disabled={!mail}>
            <Trash2 className="h-4 w-4" />
            <span className="sr-only">Delete</span>
          </Button>
          <Button variant="ghost" size="icon" disabled={!mail}>
            <Inbox className="h-4 w-4" />
            <span className="sr-only">Mark unread</span>
          </Button>
          <Button variant="ghost" size="icon" disabled={!mail}>
            <Clock className="h-4 w-4" />
            <span className="sr-only">Snooze</span>
          </Button>
          <Button variant="ghost" size="icon" disabled={!mail}>
            <Folder className="h-4 w-4" />
            <span className="sr-only">Move</span>
          </Button>
          <Button variant="ghost" size="icon" disabled={!mail}>
            <Tag className="h-4 w-4" />
            <span className="sr-only">Label</span>
          </Button>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" disabled={!mail} className="ml-auto">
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
      <div className="min-h-0 flex-1 overflow-y-auto px-7 py-7">
        <div className="mb-8 flex items-center gap-3">
          <h2 className="min-w-0 flex-1 truncate text-2xl font-bold tracking-normal text-slate-950">
            {mail.subject}
          </h2>
          <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            Inbox
          </span>
          <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full">
            <Star className="h-5 w-5" />
            <span className="sr-only">Star thread</span>
          </Button>
          <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full">
            <ExternalLink className="h-5 w-5" />
            <span className="sr-only">Open in new window</span>
          </Button>
        </div>
        <div className="flex items-start">
          <div className="flex min-w-0 items-start gap-4 text-sm">
            <Avatar className="h-10 w-10">
              <AvatarImage alt={mail.name} />
              <AvatarFallback className="bg-violet-500 font-semibold text-white">
                {getInitials(mail.name)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <div className="flex min-w-0 items-center gap-3">
                <div className="font-semibold text-slate-950">{mail.name}</div>
                <div className="truncate text-sm text-slate-500">{mail.email}</div>
              </div>
              <div className="mt-1 text-sm text-slate-500">
                to me
              </div>
            </div>
          </div>
          {mail.date && (
            <div className="ml-auto shrink-0 pl-4 text-sm text-slate-500">
              {format(new Date(mail.date), "p")} ({format(new Date(mail.date), "PP")})
            </div>
          )}
        </div>
        <div className="max-w-3xl whitespace-pre-wrap py-10 text-base leading-7 text-slate-950">
          {mail.body}
        </div>
        <div className="border-t border-border/80 py-7">
          <div className="flex items-center gap-2 text-sm">
            <span className="font-semibold text-slate-900">1 Attachments</span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-500">Scanned by neup.email</span>
            <ShieldCheck className="h-4 w-4 text-slate-400" />
          </div>
          <div className="mt-5 flex max-w-md items-center gap-4 rounded-lg border border-border bg-white p-4 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-red-50 text-red-600">
              <FileText className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-slate-950">
                {mail.subject.replace(/[^a-z0-9]+/gi, "_")}.pdf
              </div>
              <div className="mt-1 text-xs text-slate-500">1.2 MB</div>
            </div>
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <Download className="h-4 w-4" />
              <span className="sr-only">Download attachment</span>
            </Button>
          </div>
        </div>
        <div className="pb-7">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <Button type="button" variant="outline" className="rounded-full">
                  <Reply className="mr-2 h-4 w-4" />
                  Reply
                </Button>
                <Button type="button" variant="outline" className="rounded-full">
                  <ReplyAll className="mr-2 h-4 w-4" />
                  Reply all
                </Button>
                <Button type="button" variant="outline" className="rounded-full">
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
                <div className="flex flex-wrap items-center gap-2">
                  {isLoadingSuggestions &&
                    Array.from({ length: 3 }).map((_, i) => (
                      <Skeleton key={i} className="h-9 w-24 rounded-md" />
                    ))}
                  {!isLoadingSuggestions &&
                    suggestions.map((suggestion) => (
                      <Button
                        key={suggestion}
                        variant="secondary"
                        size="sm"
                        className="rounded-full"
                        onClick={(e) => {
                          e.preventDefault()
                          form.setValue("body", suggestion)
                        }}
                      >
                        {suggestion}
                      </Button>
                    ))}
                </div>
                <Button
                  type="submit"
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

function getInitials(name: string) {
  return name
    .split(" ")
    .map((chunk) => chunk[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}
