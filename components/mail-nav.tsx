"use client"

import Link from "next/link"
import { ChevronDown, LucideIcon, Plus } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@neup/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@neup/components/ui/tooltip"
import { MailCompose } from "./mail-compose"

interface NavProps {
  isCollapsed: boolean
  links: {
    title: string
    label?: string
    icon: LucideIcon
    variant: "default" | "ghost"
  }[]
  showHeader?: boolean
  sectionTitle?: string
  activeFolder?: string
  onSelectFolder?: (folder: string) => void
}

export function MailNav({ links, isCollapsed, showHeader = true, sectionTitle, activeFolder, onSelectFolder }: NavProps) {
  return (
    <div
      data-collapsed={isCollapsed}
      className={cn(
        "group flex flex-col gap-4 bg-white px-4 py-4",
        isCollapsed && "items-center gap-3 px-0 py-4"
      )}
    >
      {showHeader && (
        <>
          <div className="flex h-14 items-center justify-between">
            {!isCollapsed && (
              <h1 className="text-3xl font-bold tracking-normal text-slate-950">
                neup<span className="text-primary">.email</span>
              </h1>
            )}
          </div>
          <div className={cn(isCollapsed && "flex w-full justify-center")}>
            <MailCompose isCollapsed={isCollapsed} />
          </div>
        </>
      )}
      {sectionTitle && !isCollapsed && (
        <div className="mt-2 flex items-center justify-between px-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
          <span>{sectionTitle}</span>
          <Plus className="h-4 w-4" />
        </div>
      )}
      <nav className={cn("grid gap-1", isCollapsed && "w-full justify-items-center gap-3")}>
        {links.map((link, index) =>
          isCollapsed ? (
            <Tooltip key={index} delayDuration={0}>
              <TooltipTrigger asChild>
                <Link
                  href="#"
                  onClick={(event) => {
                    event.preventDefault()
                    onSelectFolder?.(link.title)
                  }}
                  className={cn(
                    buttonVariants({
                      type: link.variant === "default" ? "solid" : "ghost",
                      variant: link.variant === "default" ? "primary" : "tertiary",
                      size: "icon",
                    }),
                    "h-9 w-9 rounded-lg p-0 text-slate-600",
                    activeFolder === link.title &&
                      "bg-primary text-white shadow-sm hover:bg-primary/90 hover:text-white"
                  )}
                >
                  <link.icon className="h-4 w-4" />
                  <span className="sr-only">{link.title}</span>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right" className="flex items-center gap-4">
                {link.title}
                {link.label && (
                  <span className="ml-auto text-muted-foreground">
                    {link.label}
                  </span>
                )}
              </TooltipContent>
            </Tooltip>
          ) : (
            <Link
              key={index}
              href="#"
              onClick={(event) => {
                event.preventDefault()
                onSelectFolder?.(link.title)
              }}
              className={cn(
                buttonVariants({
                  type: link.variant === "default" ? "solid" : "ghost",
                  variant: link.variant === "default" ? "primary" : "tertiary",
                  size: "sm",
                }),
                activeFolder === link.title &&
                  "bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary",
                "h-11 justify-start rounded-lg px-3 text-[15px] font-medium text-slate-700"
              )}
            >
              <link.icon className="mr-2 h-4 w-4" />
              {link.title}
              {link.label && (
                <span
                  className={cn(
                    "ml-auto",
                    link.variant === "default" &&
                      "rounded-md bg-primary px-2 py-0.5 text-xs text-white"
                  )}
                >
                  {link.label}
                </span>
              )}
            </Link>
          )
        )}
        {sectionTitle && !isCollapsed && (
          <Link
            href="#"
            className="flex h-10 items-center gap-2 rounded-lg px-3 text-[15px] font-medium text-slate-700 hover:bg-accent hover:text-accent-foreground"
          >
            <ChevronDown className="h-4 w-4" />
            More
            <ChevronDown className="ml-auto h-3 w-3 text-slate-400" />
          </Link>
        )}
      </nav>
    </div>
  )
}
