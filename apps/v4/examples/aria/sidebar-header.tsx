"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import { ChevronDownIcon } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/styles/aria-nova/ui/dropdown-menu"
import {
  Sidebar,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/styles/aria-nova/ui/sidebar"

export default function AppSidebar() {
  const { t } = useTranslations()
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenuTrigger>
                <SidebarMenuButton className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground">
                  Select Workspace
                  <ChevronDownIcon className="ml-auto" />
                </SidebarMenuButton>
                <DropdownMenu className="w-(--radix-popper-anchor-width)">
                  <DropdownMenuItem>
                    <span>{t("examples.pb5592a40")}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <span>{t("examples.pf8dee9f8")}</span>
                  </DropdownMenuItem>
                </DropdownMenu>
              </DropdownMenuTrigger>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center justify-between px-4">
          <SidebarTrigger />
        </header>
      </SidebarInset>
    </SidebarProvider>
  )
}
