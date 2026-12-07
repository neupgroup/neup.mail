"use client"
import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Pencil } from "lucide-react"
import { useRouter } from "next/navigation"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@neup/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@neup/components/ui/form"
import { Button } from "@neup/components/ui/button"
import { Input } from "@neup/components/ui/input"
import { Textarea } from "@neup/components/ui/textarea"
import { useToast } from "@neup/core/hooks/useToast"
import { cn } from "@/lib/utils"
import { deleteDraft, saveDraft, sendEmail } from "@/app/actions"
import type { Mail } from "@/lib/types"

interface MailComposeProps {
  isCollapsed: boolean
  draft?: Mail | null
  onDraftSaved?: () => void
}

const formSchema = z.object({
  to: z.string().email({ message: "Invalid email address." }),
  subject: z.string().min(1, { message: "Subject is required." }),
  body: z.string().min(1, { message: "Email body cannot be empty." }),
})

// MailCompose supports composing, autosaving on close, and reopening saved drafts.
export function MailCompose({ isCollapsed, draft = null, onDraftSaved }: MailComposeProps) {
  const [open, setOpen] = React.useState(false)
  const [draftId, setDraftId] = React.useState<string | null>(null)
  const router = useRouter()
  const { toast } = useToast()
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      to: "",
      subject: "",
      body: "",
    },
  })

  const { isSubmitting } = form.formState

  React.useEffect(() => {
    if (!draft) return
    setDraftId(draft.id)
    form.reset({ to: draft.recipients[0] ?? "", subject: draft.subject === "No Subject" ? "" : draft.subject, body: draft.text })
    setOpen(true)
  }, [draft, form])

  // handleOpenChange saves non-empty compose content before closing the dialog.
  async function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      const values = form.getValues()
      if (values.to.trim() || values.subject.trim() || values.body.trim()) {
        try {
          const saved = await saveDraft({
            ...(draftId ? { id: draftId } : {}),
            to: values.to.split(/[;,]/).map((address) => address.trim()).filter(Boolean),
            subject: values.subject,
            body: values.body,
          })
          if (saved.success) {
            setDraftId(saved.id)
            router.refresh()
          } else {
            toast({ variant: "destructive", title: "Draft not saved", description: saved.error })
          }
        } catch {
          toast({ variant: "destructive", title: "Draft not saved", description: "Your draft could not be saved." })
        }
      }
      onDraftSaved?.()
    }
    setOpen(nextOpen)
  }

  // onSubmit sends the composed email and removes its saved draft after delivery succeeds.
  async function onSubmit(values: z.infer<typeof formSchema>) {
    const result = await sendEmail(values)

    if (result.success) {
      toast({
        title: "Email Sent!",
        description: "Your email has been sent successfully.",
      })
      setOpen(false)
      form.reset()
      if (draftId) await deleteDraft(draftId)
      setDraftId(null)
      onDraftSaved?.()
    } else {
      toast({
        variant: "destructive",
        title: "Failed to Send Email",
        description: result.error || "An unknown error occurred.",
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          onClick={() => {
            if (!draft) {
              setDraftId(null)
              form.reset({ to: "", subject: "", body: "" })
            }
          }}
          type="solid"
          variant="primary"
          className={cn(
            "h-12 w-full rounded-lg bg-primary text-base font-semibold shadow-[0_10px_30px_rgba(79,70,229,0.30)] hover:bg-primary/90",
            isCollapsed && "h-9 w-9 rounded-lg p-0"
          )}
        >
          {isCollapsed ? (
            <>
              <Pencil className="h-4 w-4" />
              <span className="sr-only">Compose</span>
            </>
          ) : (
            <>
              <Pencil className="mr-2 h-4 w-4" />
              Compose
            </>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <DialogHeader>
              <DialogTitle>New Message</DialogTitle>
              <DialogDescription>
                Compose a new email to send to your contacts.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <FormField
                control={form.control}
                name="to"
                render={({ field }) => (
                  <FormItem className="grid grid-cols-4 items-center gap-4">
                    <FormLabel className="text-right">To</FormLabel>
                    <FormControl>
                      <Input placeholder="recipient@example.com" className="col-span-3" {...field} />
                    </FormControl>
                    <FormMessage className="col-span-4 text-right" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                  <FormItem className="grid grid-cols-4 items-center gap-4">
                    <FormLabel className="text-right">Subject</FormLabel>
                    <FormControl>
                      <Input placeholder="Subject" className="col-span-3" {...field} />
                    </FormControl>
                    <FormMessage className="col-span-4 text-right" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="body"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Textarea rows={15} placeholder="Your message..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <DialogFooter>
              <Button htmlType="submit" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
