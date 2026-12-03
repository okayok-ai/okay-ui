"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { FileTextIcon } from "lucide-react"

import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/styles/radix-rhea/ui/attachment"

export function AttachmentSizes() {
  const { t } = useTranslations()
  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-3 py-12">
      <Attachment size="default" className="w-full">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>{t("examples.attachment.defaultAttachment")}</AttachmentTitle>
          <AttachmentDescription>{t("examples.shared.pdf24Mb")}</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment size="sm" className="w-full">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>{t("examples.attachment.smallAttachment")}</AttachmentTitle>
          <AttachmentDescription>{t("examples.shared.pdf24Mb")}</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment size="xs" className="w-full">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>{t("examples.attachment.extraSmallAttachment")}</AttachmentTitle>
        </AttachmentContent>
      </Attachment>
    </div>
  )
}
