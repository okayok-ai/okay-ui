"use client"

import { useCopy } from "@/lib/i18n/use-copy"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  FrameIcon,
  LifeBuoyIcon,
  MapIcon,
  MoreHorizontalIcon,
  PieChartIcon,
  SendIcon,
} from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/styles/aria-nova/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/styles/aria-nova/ui/sidebar"

const projects = [
  {
    name: "Design Engineering",
    url: "#",
    icon: FrameIcon,
  },
  {
    name: "Sales & Marketing",
    url: "#",
    icon: PieChartIcon,
  },
  {
    name: "Travel",
    url: "#",
    icon: MapIcon,
  },
  {
    name: "Support",
    url: "#",
    icon: LifeBuoyIcon,
  },
  {
    name: "Feedback",
    url: "#",
    icon: SendIcon,
  },
]

export default function AppSidebar() {
  const copyText = useCopy()
  const { t } = useTranslations()

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>{t("examples.projects")}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {projects.map((project) => (
                  <SidebarMenuItem key={copyText(project.name)}>
                    <SidebarMenuButton
                      href={project.url}
                      className="group-has-[[data-state=open]]/menu-item:bg-sidebar-accent"
                    >
                      <project.icon />
                      <span>{copyText(project.name)}</span>
                    </SidebarMenuButton>
                    <DropdownMenuTrigger>
                      <SidebarMenuAction>
                        <MoreHorizontalIcon />
                        <span className="sr-only">{t("examples.more")}</span>
                      </SidebarMenuAction>
                      <DropdownMenu placement="right top">
                        <DropdownMenuItem>
                          <span>{t("examples.sidebar.editProject")}</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <span>{t("examples.sidebar.deleteProject")}</span>
                        </DropdownMenuItem>
                      </DropdownMenu>
                    </DropdownMenuTrigger>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  )
}
