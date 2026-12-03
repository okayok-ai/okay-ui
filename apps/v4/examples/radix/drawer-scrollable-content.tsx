"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/radix-nova/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/styles/radix-nova/ui/drawer"

export function DrawerScrollableContent() {
  const { t } = useTranslations()

  return (
    <Drawer direction="right">
      <DrawerTrigger asChild>
        <Button variant="outline">{t("examples.scrollableContent")}</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{t("examples.drawer.moveGoal")}</DrawerTitle>
          <DrawerDescription>{t("examples.drawer.setDailyActivityGoal")}</DrawerDescription>
        </DrawerHeader>
        <div className="no-scrollbar overflow-y-auto px-4">
          {Array.from({ length: 10 }).map((_, index) => (
            <p
              key={index}
              className="mb-4 leading-normal style-lyra:mb-2 style-lyra:leading-relaxed"
            >
              {t("examples.placeholderParagraph")}
            </p>
          ))}
        </div>
        <DrawerFooter>
          <Button>{t("examples.submit")}</Button>
          <DrawerClose asChild>
            <Button variant="outline">{t("common.cancel")}</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
