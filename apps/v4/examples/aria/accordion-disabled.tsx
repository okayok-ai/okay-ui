"use client"


import { useCopy } from "@/lib/i18n/use-copy"
import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/styles/aria-nova/ui/accordion"

export default function AccordionDisabled() {
  const copyText = useCopy()

  const { t } = useTranslations()
  return (
    <Accordion className="w-full">
      <AccordionItem id="item-1">
        <AccordionTrigger>{t("examples.accordion.accessMyAccountHistory")}</AccordionTrigger>
        <AccordionContent>
          {copyText("Yes, you can view your complete account history including all transactions, plan changes, and support tickets in the Account History section of your dashboard.")}</AccordionContent>
      </AccordionItem>
      <AccordionItem id="item-2" isDisabled>
        <AccordionTrigger>{t("examples.accordion.premiumFeatureInformation")}</AccordionTrigger>
        <AccordionContent>
          {copyText("This section contains information about premium features. Upgrade your plan to access this content.")}</AccordionContent>
      </AccordionItem>
      <AccordionItem id="item-3">
        <AccordionTrigger>{t("examples.accordion.updateMyEmailAddress")}</AccordionTrigger>
        <AccordionContent>
          {copyText("You can update your email address in your account settings. You'll receive a verification email at your new address to confirm the change.")}</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
