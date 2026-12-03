"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { ChevronDownIcon, LifeBuoyIcon, SendIcon } from "lucide-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/styles/aria-nova/ui/collapsible"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/styles/aria-nova/ui/sidebar"

export default function AppSidebar() {
  const { t } = useTranslations()

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          <Collapsible defaultExpanded className="group/collapsible">
            <SidebarGroup>
              <SidebarGroupLabel
                elementType={CollapsibleTrigger}
                className="text-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              >
                {t("examples.shared.help")}
                <ChevronDownIcon className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
              </SidebarGroupLabel>
              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton>
                        <LifeBuoyIcon />
                        {t("homeCards.support")}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton>
                        <SendIcon />
                        {t("examples.field.feedback")}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  )
}
