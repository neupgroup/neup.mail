"use client"

import Link from "next/link"
import { Userbar } from "@neup/components/elements/userbar"
import { cn } from "@/lib/utils"
import type { Account } from "@/lib/types"

interface UserNavProps {
  isCollapsed?: boolean
  account?: Account
}

// Link the profile bar directly to the user's profile page.
export function UserNav({ isCollapsed = false, account }: UserNavProps) {
  const displayName = account?.name?.trim() || "No account selected"
  const neupid = account?.email?.replace(/^@/, "") ?? ""

  return (
    <Link
      href="/profile"
      aria-label={`Open profile for ${displayName}`}
      className={cn("block rounded-full", isCollapsed && "[&_p]:hidden")}
    >
      <Userbar
        displayName={displayName}
        displayImage={account?.icon}
        neupid={neupid}
        className="border-transparent hover:border-transparent hover:bg-transparent hover:shadow-none"
      />
    </Link>
  )
}
