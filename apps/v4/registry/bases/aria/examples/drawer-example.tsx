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

const PARAGRAPHS = [
  "Your changes are saved automatically as you type.",
  "Delivery usually takes three to five business days, depending on your location and the shipping method you selected at checkout.",
  "We use your email address for account notifications and order updates. You can change this anytime from your profile settings.",
  "Two-factor authentication adds an extra layer of security to your account. When enabled, you'll need to enter a code from your authenticator app in addition to your password. We recommend enabling it if you store payment methods or sensitive information.",
  "By continuing, you agree to our Terms of Service and Privacy Policy. We collect usage data to improve the product, personalize your experience, and troubleshoot issues. You can export or delete your data at any time from the account settings page. Third-party integrations may have their own policies, and you should review them before connecting external services.",
  "Refunds are processed within five to ten business days after we receive your return. Items must be unused and in their original packaging to qualify. Shipping costs are non-refundable unless the return is due to our error or a defective product. Once approved, the refund is issued to your original payment method; credit card refunds may take an additional billing cycle to appear on your statement. If you paid with store credit, the balance is restored to your account immediately. Contact support if you haven't received your refund after two weeks.",
  "Last updated March 12, 2026.",
  "Upgrade to Pro for unlimited projects, priority support, and advanced analytics. Cancel anytime from billing settings.",
  "You haven't verified your email yet. Check your inbox for a confirmation link—we sent it when you signed up. The link expires after 24 hours, but you can request a new one below.",
  "API requests are rate-limited to 1,000 calls per hour on the free plan. Exceeding the limit returns a 429 response with a Retry-After header. Upgrade to a paid plan for higher limits and dedicated support. Webhook deliveries are retried up to three times with exponential backoff if your endpoint returns a non-2xx status.",
  "No payment method on file.",
  "Our design team rebuilt the checkout flow last quarter after interviews with forty-two customers. The biggest friction point was surprise fees at the final step, so we moved shipping and tax estimates earlier in the process. Early tests show a twelve percent drop in cart abandonment. We're still rolling out the update region by region, and you may see the old flow until your account is migrated.",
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
            Footer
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
                  {PARAGRAPHS[index % PARAGRAPHS.length]}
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
                  {PARAGRAPHS[index % PARAGRAPHS.length]}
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
                  {PARAGRAPHS[index % PARAGRAPHS.length]}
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
                  {PARAGRAPHS[index % PARAGRAPHS.length]}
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
                    {PARAGRAPHS[index % PARAGRAPHS.length]}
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
