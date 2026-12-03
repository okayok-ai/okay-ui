"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { useIsMobile } from "@/hooks/use-mobile"
import { Button } from "@/styles/base-nova/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/styles/base-nova/ui/drawer"
import { TypesetDocsContent } from "@/app/(app)/(typeset)/components/docs-panel"

export function TypesetGetCodeDrawer({ className }: { className?: string }) {
  const { t } = useTranslations()

  const isMobile = useIsMobile()

  return (
    <Drawer swipeDirection={isMobile ? "down" : "right"}>
      <DrawerTrigger
        render={
          <Button variant="outline" className={className}>
            {t("create.getCode")}
          </Button>
        }
      />
      <DrawerContent
        data-mobile={isMobile}
        className="data-[mobile=true]:max-h-[85svh]"
      >
        <DrawerHeader>
          <DrawerTitle>{t("create.getCode")}</DrawerTitle>
          <DrawerDescription>
            {t("visitor.installTypesetWithTheValuesYou")}
          </DrawerDescription>
        </DrawerHeader>
        <TypesetDocsContent />
        <DrawerFooter>
          <DrawerClose render={<Button variant="outline" />}>{t("common.done")}</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
