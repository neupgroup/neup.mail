"use client"

import {
  Archive,
  ArchiveX,
  Forward,
  MoreVertical,
  Reply,
  ReplyAll,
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
import { Separator } from "@/components/ui/separator"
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
      <div className="p-8 text-center text-muted-foreground">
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
    <div className="flex h-full flex-col">
      <div className="flex items-center p-2">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" disabled={!mail}>
            <Archive className="h-4 w-4" />
            <span className="sr-only">Archive</span>
          </Button>
          <Button variant="ghost" size="icon" disabled={!mail}>
            <ArchiveX className="h-4 w-4" />
            <span className="sr-only">Move to junk</span>
          </Button>
          <Separator orientation="vertical" className="mx-1 h-6" />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="ghost" size="icon" disabled={!mail}>
            <Reply className="h-4 w-4" />
            <span className="sr-only">Reply</span>
          </Button>
          <Button variant="ghost" size="icon" disabled={!mail}>
            <ReplyAll className="h-4 w-4" />
            <span className="sr-only">Reply all</span>
          </Button>
          <Button variant="ghost" size="icon" disabled={!mail}>
            <Forward className="h-4 w-4" />
            <span className="sr-only">Forward</span>
          </Button>
        </div>
        <Separator orientation="vertical" className="mx-2 h-6" />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" disabled={!mail}>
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
      <Separator />
      <div className="flex flex-1 flex-col">
        <div className="flex items-start p-4">
          <div className="flex items-start gap-4 text-sm">
            <Avatar>
              <AvatarImage alt={mail.name} />
              <AvatarFallback>
                {mail.name
                  .split(" ")
                  .map((chunk) => chunk[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="grid gap-1">
              <div className="font-semibold">{mail.name}</div>
              <div className="line-clamp-1 text-xs">{mail.subject}</div>
              <div className="line-clamp-1 text-xs">
                <span className="font-medium">Reply-To:</span> {mail.email}
              </div>
            </div>
          </div>
          {mail.date && (
            <div className="ml-auto text-xs text-muted-foreground">
              {format(new Date(mail.date), "PPpp")}
            </div>
          )}
        </div>
        <Separator />
        <div className="flex-1 whitespace-pre-wrap p-4 text-sm">
          {mail.body}
        </div>
        <Separator className="mt-auto" />
        <div className="p-4">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="body"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Textarea
                        className="p-4"
                        placeholder={`Reply to ${mail.name}...`}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex items-center">
                <div className="flex items-center gap-2">
                  {isLoadingSuggestions &&
                    Array.from({ length: 3 }).map((_, i) => (
                      <Skeleton key={i} className="h-9 w-24 rounded-md" />
                    ))}
                  {!isLoadingSuggestions &&
                    suggestions.map((suggestion) => (
                      <Button
                        key={suggestion}
                        variant="ghost"
                        size="sm"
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
                  className="ml-auto"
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
