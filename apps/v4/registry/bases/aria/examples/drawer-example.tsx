"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/aria/components/example"
import { Button } from "@/registry/bases/aria/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/bases/aria/ui/drawer"

const PARAGRAPH_KEYS = [
  "examples.drawer.copy1",
  "examples.drawer.copy2",
  "examples.drawer.copy3",
  "examples.drawer.copy4",
  "examples.drawer.copy5",
  "examples.drawer.copy6",
  "examples.drawer.copy7",
  "examples.drawer.copy8",
  "examples.drawer.copy9",
  "examples.drawer.copy10",
  "examples.drawer.copy11",
  "examples.drawer.copy12",
]

export default function DrawerExample() {
  return (
    <ExampleWrapper>
      <DrawerDemo />
      <DrawerSwipeHandleExample />
      <DrawerPosition />
      <DrawerCustomWidthAndHeight />
      <DrawerScrollable />
      <DrawerSnapPoints />
      <DrawerNested />
      <DrawerNonModal />
    </ExampleWrapper>
  )
}

function DrawerDemo() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h191")}>
      <div className="flex flex-wrap gap-2">
        <Drawer>
          <DrawerTrigger render={<Button variant="outline" />}>
            {t("examples.drawer.openDrawer")}
          </DrawerTrigger>
          <DrawerContent>
            <div className="p-4">
              <div className="h-80 w-full bg-muted" />
            </div>
          </DrawerContent>
        </Drawer>
        <Drawer>
          <DrawerTrigger render={<Button variant="outline" />}>
            {t("examples.resizable.header")}
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>{t("examples.editProfile")}</DrawerTitle>
              <DrawerDescription>
                {t("examples.more.profileDone")}
              </DrawerDescription>
            </DrawerHeader>
            <div className="p-4">
              <div className="h-80 w-full bg-muted" />
            </div>
          </DrawerContent>
        </Drawer>
        <Drawer>
          <DrawerTrigger render={<Button variant="outline" />}>
            {t("examples.drawer.footer")}
          </DrawerTrigger>
          <DrawerContent>
            <div className="p-4">
              <div className="h-80 w-full bg-muted" />
            </div>
            <DrawerFooter>
              <Button>{t("examples.submit")}</Button>
              <DrawerClose render={<Button variant="outline" />}>
                {t("common.cancel")}
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
        <Drawer>
          <DrawerTrigger render={<Button variant="outline" />}>
            {t("examples.drawer.headerAndFooter")}
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>{t("examples.editProfile")}</DrawerTitle>
              <DrawerDescription>
                {t("examples.more.profileDone")}
              </DrawerDescription>
            </DrawerHeader>
            <div className="p-4">
              <div className="h-80 w-full bg-muted" />
            </div>
            <DrawerFooter>
              <Button>{t("examples.submit")}</Button>
              <DrawerClose render={<Button variant="outline" />}>
                {t("common.cancel")}
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
        <Drawer>
          <DrawerTrigger render={<Button variant="outline" />}>
            {t("examples.drawer.edgeToEdge")}
          </DrawerTrigger>
          <DrawerContent>
            <div className="h-80 w-full bg-blue-200" />
          </DrawerContent>
        </Drawer>
      </div>
    </Example>
  )
}

function DrawerSwipeHandleExample() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h192")}>
      <div className="flex flex-wrap gap-2">
        {DRAWER_SIDES.map((side) => (
          <Drawer key={side} swipeDirection={side} showSwipeHandle>
            <DrawerTrigger
              render={<Button variant="outline" className="capitalize" />}
            >
              {drawerSideLabel(side, t)}
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle className="capitalize">{t("examples.drawer.drawer")}</DrawerTitle>
                <DrawerDescription>
                  {t("examples.drawer.swipeHandle")}
                </DrawerDescription>
              </DrawerHeader>
              <div className="flex-1 p-4">
                <div className="bg-muted group-data-[swipe-axis=x]/drawer-popup:size-full group-data-[swipe-axis=y]/drawer-popup:h-80 group-data-[swipe-axis=y]/drawer-popup:w-full" />
              </div>
            </DrawerContent>
          </Drawer>
        ))}
      </div>
    </Example>
  )
}

function DrawerCustomWidthAndHeight() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h193")}>
      <div className="flex flex-wrap gap-2">
        <Drawer swipeDirection="down">
          <DrawerTrigger render={<Button variant="outline" />}>
            {t("examples.drawer.down")}
          </DrawerTrigger>
          <DrawerContent className="data-[swipe-direction=down]:h-64">
            <DrawerHeader>
              <DrawerTitle>{t("examples.drawer.down")}{t("examples.drawer.suffix")}</DrawerTitle>
              <DrawerDescription>
                {t("examples.phrase.p007")}
              </DrawerDescription>
            </DrawerHeader>
            <div className="flex-1 scroll-fade scrollbar-thin overflow-y-auto p-4">
              {Array.from({ length: 10 }).map((_, index) => (
                <p
                  key={index}
                  className="mb-4 leading-normal style-lyra:mb-2 style-lyra:leading-relaxed"
                >
                  {t(PARAGRAPH_KEYS[index % PARAGRAPH_KEYS.length])}
                </p>
              ))}
            </div>
            <DrawerFooter>
              <DrawerClose render={<Button variant="outline" />}>
                {t("examples.close")}
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
        <Drawer swipeDirection="up">
          <DrawerTrigger render={<Button variant="outline" />}>
            {t("examples.drawer.up")}
          </DrawerTrigger>
          <DrawerContent className="data-[swipe-direction=up]:h-[50vh]">
            <DrawerHeader>
              <DrawerTitle>{t("examples.drawer.up")}{t("examples.drawer.suffix")}</DrawerTitle>
              <DrawerDescription>
                {t("examples.phrase.p007")}
              </DrawerDescription>
            </DrawerHeader>
            <div className="flex-1 scroll-fade overflow-y-auto p-4">
              {Array.from({ length: 10 }).map((_, index) => (
                <p
                  key={index}
                  className="mb-4 leading-normal style-lyra:mb-2 style-lyra:leading-relaxed"
                >
                  {t(PARAGRAPH_KEYS[index % PARAGRAPH_KEYS.length])}
                </p>
              ))}
            </div>
            <DrawerFooter>
              <DrawerClose render={<Button variant="outline" />}>
                {t("examples.close")}
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
        <Drawer swipeDirection="left">
          <DrawerTrigger render={<Button variant="outline" />}>
            {t("visitor.left")}
          </DrawerTrigger>
          <DrawerContent className="data-[swipe-direction=left]:w-xl">
            <DrawerHeader>
              <DrawerTitle>{t("examples.drawer.left")}{t("examples.drawer.suffix")}</DrawerTitle>
              <DrawerDescription>{t("examples.more.m011")}</DrawerDescription>
            </DrawerHeader>
            <div className="flex-1 scroll-fade overflow-y-auto p-4">
              {Array.from({ length: 10 }).map((_, index) => (
                <p
                  key={index}
                  className="mb-4 leading-normal style-lyra:mb-2 style-lyra:leading-relaxed"
                >
                  {t(PARAGRAPH_KEYS[index % PARAGRAPH_KEYS.length])}
                </p>
              ))}
            </div>
            <DrawerFooter>
              <DrawerClose render={<Button variant="outline" />}>
                {t("examples.close")}
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
        <Drawer swipeDirection="right">
          <DrawerTrigger render={<Button variant="outline" />}>
            {t("examples.dropdownMenu.right")}
          </DrawerTrigger>
          <DrawerContent className="data-[swipe-direction=right]:w-xs">
            <DrawerHeader>
              <DrawerTitle>{t("examples.drawer.right")}{t("examples.drawer.suffix")}</DrawerTitle>
              <DrawerDescription>{t("examples.more.m011")}</DrawerDescription>
            </DrawerHeader>
            <div className="flex-1 scroll-fade overflow-y-auto p-4">
              {Array.from({ length: 10 }).map((_, index) => (
                <p
                  key={index}
                  className="mb-4 leading-normal style-lyra:mb-2 style-lyra:leading-relaxed"
                >
                  {t(PARAGRAPH_KEYS[index % PARAGRAPH_KEYS.length])}
                </p>
              ))}
            </div>
            <DrawerFooter>
              <DrawerClose render={<Button variant="outline" />}>
                {t("examples.close")}
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </div>
    </Example>
  )
}

const DRAWER_SIDES = ["up", "right", "down", "left"] as const

function DrawerPosition() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h194")}>
      <div className="flex flex-wrap gap-2">
        {DRAWER_SIDES.map((side) => (
          <Drawer key={side} swipeDirection={side}>
            <DrawerTrigger
              render={<Button variant="outline" className="capitalize" />}
            >
              {drawerSideLabel(side, t)}
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>{t("examples.drawer.moveGoal")}</DrawerTitle>
                <DrawerDescription>
                  {t("examples.drawer.setDailyActivityGoal")}
                </DrawerDescription>
              </DrawerHeader>
              <div className="flex-1 p-4">
                <div className="bg-muted group-data-[swipe-axis=x]/drawer-popup:size-full group-data-[swipe-axis=y]/drawer-popup:h-80 group-data-[swipe-axis=y]/drawer-popup:w-full" />
              </div>
              <DrawerFooter>
                <Button>{t("examples.submit")}</Button>
                <DrawerClose render={<Button variant="outline" />}>
                  {t("common.cancel")}
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        ))}
      </div>
    </Example>
  )
}

function DrawerScrollable() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.scrollableContent")}>
      <div className="flex flex-wrap gap-2">
        {DRAWER_SIDES.map((side) => (
          <Drawer key={side} swipeDirection={side}>
            <DrawerTrigger
              render={<Button variant="outline" className="capitalize" />}
            >
              {drawerSideLabel(side, t)}
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>{t("examples.drawer.moveGoal")}</DrawerTitle>
                <DrawerDescription>
                  {t("examples.drawer.setDailyActivityGoal")}
                </DrawerDescription>
              </DrawerHeader>
              <div className="flex-1 scroll-fade overflow-y-auto p-4">
                {Array.from({ length: 20 }).map((_, index) => (
                  <p
                    key={index}
                    className="mb-4 leading-normal style-lyra:mb-2 style-lyra:leading-relaxed"
                  >
                    {t(PARAGRAPH_KEYS[index % PARAGRAPH_KEYS.length])}
                  </p>
                ))}
              </div>
              <DrawerFooter>
                <Button>{t("examples.submit")}</Button>
                <DrawerClose render={<Button variant="outline" />}>
                  {t("common.cancel")}
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        ))}
      </div>
    </Example>
  )
}

const SNAP_POINTS = ["31rem", 1]

function DrawerSnapPoints() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h195")}>
      <Drawer snapPoints={SNAP_POINTS} showSwipeHandle>
        <DrawerTrigger render={<Button variant="outline" />}>
          {t("visitor.openSnapDrawer")}
        </DrawerTrigger>
        <DrawerContent className="max-h-[calc(100dvh-1rem)]">
          <DrawerHeader>
            <DrawerTitle>{t("examples.drawer.snapPoints")}</DrawerTitle>
            <DrawerDescription>
              {t("examples.paragraph.i002")}
            </DrawerDescription>
          </DrawerHeader>
          <div className="grid flex-1 scroll-fade gap-3 overflow-y-auto p-4">
            {Array.from({ length: 16 }).map((_, index) => (
              <div key={index} className="h-12 bg-muted" />
            ))}
          </div>
        </DrawerContent>
      </Drawer>
    </Example>
  )
}

function DrawerNested() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s024")}>
      <div className="flex flex-wrap gap-2">
        {DRAWER_SIDES.map((side) => (
          <Drawer key={side} swipeDirection={side} showSwipeHandle>
            <DrawerTrigger
              render={<Button variant="outline" className="capitalize" />}
            >
              {drawerSideLabel(side, t)}
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle className="capitalize">{drawerSideLabel(side, t)}{t("examples.drawer.suffix")}</DrawerTitle>
                <DrawerDescription>
                  {t("visitor.openAnotherDrawerFromTheSame")}
                </DrawerDescription>
              </DrawerHeader>
              <div className="flex-1 p-4">
                <div className="bg-muted group-data-[swipe-axis=x]/drawer-popup:size-full group-data-[swipe-axis=y]/drawer-popup:h-80 group-data-[swipe-axis=y]/drawer-popup:w-full" />
              </div>
              <DrawerFooter>
                <Drawer swipeDirection={side}>
                  <DrawerTrigger render={<Button />}>
                    {t("examples.drawer.openNested")}
                  </DrawerTrigger>
                  <DrawerContent>
                    <DrawerHeader>
                      <DrawerTitle>{t("examples.tail.t02")}</DrawerTitle>
                      <DrawerDescription>
                        {t("visitor.theParentDrawerStaysMountedBehind")}
                      </DrawerDescription>
                    </DrawerHeader>
                    <div className="flex-1 p-4">
                      <div className="bg-muted group-data-[swipe-axis=x]/drawer-popup:size-full group-data-[swipe-axis=y]/drawer-popup:h-80 group-data-[swipe-axis=y]/drawer-popup:w-full" />
                    </div>
                    <DrawerFooter>
                      <Drawer swipeDirection={side}>
                        <DrawerTrigger render={<Button />}>
                          {t("examples.drawer.openThird")}
                        </DrawerTrigger>
                        <DrawerContent>
                          <DrawerHeader>
                            <DrawerTitle>{t("examples.drawer.thirdDrawer")}</DrawerTitle>
                            <DrawerDescription>
                              {t("visitor.thisIsTheFrontmostDrawerIn")}
                            </DrawerDescription>
                          </DrawerHeader>
                          <div className="flex-1 p-4">
                            <div className="bg-muted group-data-[swipe-axis=x]/drawer-popup:size-full group-data-[swipe-axis=y]/drawer-popup:h-80 group-data-[swipe-axis=y]/drawer-popup:w-full" />
                          </div>
                          <DrawerFooter>
                            <DrawerClose render={<Button variant="outline" />}>
                              {t("examples.close")}
                            </DrawerClose>
                          </DrawerFooter>
                        </DrawerContent>
                      </Drawer>
                      <DrawerClose render={<Button variant="outline" />}>
                        {t("examples.close")}
                      </DrawerClose>
                    </DrawerFooter>
                  </DrawerContent>
                </Drawer>
                <DrawerClose render={<Button variant="outline" />}>
                  {t("examples.close")}
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        ))}
      </div>
    </Example>
  )
}

function DrawerNonModal() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h196")}>
      <Drawer modal={false} disablePointerDismissal swipeDirection="right">
        <DrawerTrigger render={<Button variant="outline" />}>
          {t("examples.drawer.nonModal")}
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>{t("examples.drawer.nonModalDrawer")}</DrawerTitle>
          </DrawerHeader>
          <div className="flex-1 p-4">
            <div className="bg-muted group-data-[swipe-axis=x]/drawer-popup:size-full group-data-[swipe-axis=y]/drawer-popup:h-80 group-data-[swipe-axis=y]/drawer-popup:w-full" />
          </div>
          <DrawerFooter>
            <DrawerClose render={<Button variant="outline" />}>
              {t("examples.close")}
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
