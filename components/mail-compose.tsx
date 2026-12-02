"use client"
import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Pencil } from "lucide-react"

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
import { sendEmail } from "@/app/actions"

interface MailComposeProps {
  isCollapsed: boolean
}

const formSchema = z.object({
  to: z.string().email({ message: "Invalid email address." }),
  subject: z.string().min(1, { message: "Subject is required." }),
  body: z.string().min(1, { message: "Email body cannot be empty." }),
})

export function MailCompose({ isCollapsed }: MailComposeProps) {
  const [open, setOpen] = React.useState(false)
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

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const result = await sendEmail(values)

    if (result.success) {
      toast({
        title: "Email Sent!",
        description: "Your email has been sent successfully.",
      })
      setOpen(false)
      form.reset()
    } else {
      toast({
        variant: "destructive",
        title: "Failed to Send Email",
        description: result.error || "An unknown error occurred.",
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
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
