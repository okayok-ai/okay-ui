"use client"

import { useTranslations } from "@/lib/i18n/use-translations"


import { useCopy } from "@/lib/i18n/use-copy"
import { Button } from "@/registry/bases/radix/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/bases/radix/ui/card"
import { SidebarInput } from "@/registry/bases/radix/ui/sidebar"

export function SidebarOptInForm() {
  const { t } = useTranslations()

  const copyText = useCopy()

  return (
    <Card className="gap-2 py-4 shadow-none">
      <CardHeader className="px-4">
        <CardTitle className="text-sm">{copyText("Subscribe to our newsletter")}</CardTitle>
        <CardDescription>
          {copyText("Opt-in to receive updates and news about the sidebar.")}</CardDescription>
      </CardHeader>
      <CardContent className="px-4">
        <form>
          <div className="grid gap-2.5">
            <SidebarInput type="email" placeholder={copyText("Email")} />
            <Button className="w-full bg-sidebar-primary text-sidebar-primary-foreground shadow-none">
              {copyText("Subscribe")}</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
