"use client"


import { useCopy } from "@/lib/i18n/use-copy"
import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/styles/radix-nova/ui/accordion"

export default function AccordionDemo() {
  const copyText = useCopy()

  const { t } = useTranslations()
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue="shipping"
      className="max-w-lg"
    >
      <AccordionItem value="shipping">
        <AccordionTrigger>{t("examples.accordion.shippingOptions")}</AccordionTrigger>
        <AccordionContent>
          {copyText("We offer standard (5-7 days), express (2-3 days), and overnight shipping. Free shipping on international orders.")}</AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger>{t("examples.accordion.returnPolicy")}</AccordionTrigger>
        <AccordionContent>
          {copyText("Returns accepted within 30 days. Items must be unused and in original packaging. Refunds processed within 5-7 business days.")}</AccordionContent>
      </AccordionItem>
      <AccordionItem value="support">
        <AccordionTrigger>{t("examples.accordion.contactCustomerSupport")}</AccordionTrigger>
        <AccordionContent>
          {copyText("Reach us via email, live chat, or phone. We respond within 24 hours during business days.")}</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
