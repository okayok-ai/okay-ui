"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/aria-nova/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/styles/aria-nova/ui/drawer"

const SNAP_POINTS = ["31rem", 1]

export function DrawerSnapPoints() {
  const { t } = useTranslations()

  return (
    <Drawer snapPoints={SNAP_POINTS} showSwipeHandle>
      <DrawerTrigger render={<Button variant="outline" />}>
        {t("visitor.openSnapDrawer")}
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{t("examples.drawer.snapPoints")}</DrawerTitle>
          <DrawerDescription>
            {t("visitor.dragTheDrawerToSnapBetween")}
          </DrawerDescription>
        </DrawerHeader>
        <div className="flex-1 p-4">
          <div className="rounded-2xl bg-muted group-data-[swipe-axis=x]/drawer-popup:size-full group-data-[swipe-axis=y]/drawer-popup:h-80 group-data-[swipe-axis=y]/drawer-popup:w-full" />
        </div>
        <DrawerFooter>
          <DrawerClose render={<Button />}>{t("examples.close")}</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
