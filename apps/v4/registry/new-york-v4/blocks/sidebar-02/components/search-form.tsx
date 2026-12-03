"use client"

import { useCopy } from "@/lib/i18n/use-copy"
import { Search } from "lucide-react"

import { Label } from "@/registry/new-york-v4/ui/label"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarInput,
} from "@/registry/new-york-v4/ui/sidebar"

export function SearchForm({ ...props }: React.ComponentProps<"form">) {
  const copyText = useCopy()

  return (
    <form {...props}>
      <SidebarGroup className="py-0">
        <SidebarGroupContent className="relative">
          <Label htmlFor="search" className="sr-only">
            {copyText("Search")}</Label>
          <SidebarInput
            id="search"
            placeholder={copyText("Search the docs...")}
            className="pl-8"
          />
          <Search className="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none" />
        </SidebarGroupContent>
      </SidebarGroup>
    </form>
  )
}
