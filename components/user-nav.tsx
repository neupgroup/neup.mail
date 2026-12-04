"use client"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@neup/components/ui/avatar"
import { Button } from "@neup/components/ui/button"
import { ChevronDown } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@neup/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import type { Account } from "@/lib/types"

interface UserNavProps {
  isCollapsed?: boolean
  account?: Account
}

export function UserNav({ isCollapsed = false, account }: UserNavProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="ghost" variant="tertiary" className={cn("relative h-11 gap-2 rounded-full px-1.5 pr-3", isCollapsed && "h-9 w-9 p-0")}>
          <Avatar className="h-9 w-9">
            <AvatarImage src={account?.icon || undefined} alt={account?.name} />
            <AvatarFallback className="bg-slate-900 text-xs font-semibold text-white">
              {account?.name
                ? account.name
                    .split(" ")
                    .map((chunk) => chunk[0])
                    .join("")
                : "?"}
            </AvatarFallback>
          </Avatar>
          {!isCollapsed && (
            <>
              <span className="absolute bottom-1 left-8 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
              {account?.name && (
                <span className="max-w-[140px] truncate text-sm font-medium text-slate-700">
                  {account.name}
                </span>
              )}
              <ChevronDown className="h-4 w-4 text-slate-500" />
            </>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{account?.name || "No account selected"}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {account?.email || "Connect a mailbox in settings."}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            Profile
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            Billing
            <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            Settings
            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          Log out
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
