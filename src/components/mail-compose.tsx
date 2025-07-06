"use client"
import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { FilePlus2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface MailComposeProps {
  isCollapsed: boolean
}

export function MailCompose({ isCollapsed }: MailComposeProps) {
  const [open, setOpen] = React.useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="default"
          className={cn(
            "w-full",
            isCollapsed && "h-9 w-9 p-0"
          )}
        >
          {isCollapsed ? (
            <>
              <FilePlus2 className="h-4 w-4" />
              <span className="sr-only">Compose</span>
            </>
          ) : (
            <>
              <FilePlus2 className="mr-2 h-4 w-4" />
              Compose
            </>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>New Message</DialogTitle>
          <DialogDescription>
            Compose a new email to send to your contacts.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="to" className="text-right">
              To
            </Label>
            <Input id="to" placeholder="recipient@example.com" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="subject" className="text-right">
              Subject
            </Label>
            <Input id="subject" placeholder="Subject" className="col-span-3" />
          </div>
          <Textarea rows={15} placeholder="Your message..." />
        </div>
        <DialogFooter>
          <Button type="submit" onClick={() => setOpen(false)}>Send</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
