"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/base-rhea/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/styles/base-rhea/ui/drawer"

export function DrawerWithSides() {
  const { t } = useTranslations()

  return (
    <Drawer swipeDirection="left">
      <DrawerTrigger render={<Button variant="secondary" />}>
        {t("visitor.openLeftDrawer")}
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{t("examples.drawer.moveGoal")}</DrawerTitle>
          <DrawerDescription>{t("examples.drawer.setDailyActivityGoal")}</DrawerDescription>
        </DrawerHeader>
        <div className="flex-1 p-4">
          <div className="size-full rounded-2xl bg-muted" />
        </div>
        <DrawerFooter>
          <DrawerClose render={<Button />}>{t("examples.close")}</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
