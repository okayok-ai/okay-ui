"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/radix/components/example"
import { Button } from "@/registry/bases/radix/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/bases/radix/ui/drawer"

export default function DrawerExample() {
  return (
    <ExampleWrapper>
      <DrawerScrollableContent />
      <DrawerWithSides />
    </ExampleWrapper>
  )
}

const DRAWER_SIDES = ["top", "right", "bottom", "left"] as const

function DrawerWithSides() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s003")}>
      <div className="flex flex-wrap gap-2">
        {DRAWER_SIDES.map((side) => (
          <Drawer
            key={side}
            direction={
              side === "bottom" ? undefined : (side as "top" | "right" | "left")
            }
          >
            <DrawerTrigger asChild>
              <Button
                variant="outline"
                className="capitalize style-sera:uppercase"
              >
                {drawerSideLabel(side, t)}
              </Button>
            </DrawerTrigger>
            <DrawerContent className="data-[vaul-drawer-direction=bottom]:max-h-[50vh] data-[vaul-drawer-direction=top]:max-h-[50vh]">
              <DrawerHeader>
                <DrawerTitle>{t("examples.drawer.moveGoal")}</DrawerTitle>
                <DrawerDescription>
                  {t("examples.drawer.setDailyActivityGoal")}
                </DrawerDescription>
              </DrawerHeader>
              <div className="no-scrollbar overflow-y-auto px-4">
                {Array.from({ length: 10 }).map((_, index) => (
                  <p
                    key={index}
                    className="mb-4 leading-normal style-lyra:mb-2 style-lyra:leading-relaxed style-sera:leading-relaxed"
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
        ))}
      </div>
    </Example>
  )
}

function DrawerScrollableContent() {
  const { t } = useTranslations()

  return (
    <Example title={t("examples.scrollableContent")}>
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
                className="mb-4 leading-normal style-lyra:mb-2 style-lyra:leading-relaxed style-sera:leading-relaxed"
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
    </Example>
  )
}

/** 把抽屉方向值显示成当前语言。方向参数本身仍传给组件。 */
function drawerSideLabel(side: string, t: (key: string) => string) {
  if (side === "up" || side === "top") return t("examples.drawer.up")
  if (side === "right") return t("examples.drawer.right")
  if (side === "down" || side === "bottom") return t("examples.drawer.down")
  if (side === "left") return t("examples.drawer.left")
  return side
}
