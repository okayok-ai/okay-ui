"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { CopyIcon, FileSearchIcon, XIcon } from "lucide-react"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "@/styles/aria-rhea/ui/attachment"
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/styles/aria-rhea/ui/dialog"

export function AttachmentTriggerDemo() {
  const { t } = useTranslations()
  return (
    <div className="mx-auto w-full max-w-sm py-12">
      <DialogTrigger>
        <Attachment className="w-full">
          <AttachmentMedia>
            <FileSearchIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>research-summary.pdf</AttachmentTitle>
            <AttachmentDescription>{t("examples.attachment.openPreviewDialog")}</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction aria-label={t("examples.attachment.copyLink")}>
              <CopyIcon />
            </AttachmentAction>
            <AttachmentAction aria-label={t("examples.attachment.removeResearchSummaryPdf")}>
              <XIcon />
            </AttachmentAction>
          </AttachmentActions>
          <DialogTrigger>
            <AttachmentTrigger aria-label={t("examples.attachment.previewResearchSummaryPdf")} />
          </DialogTrigger>
        </Attachment>
        <Dialog className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>research-summary.pdf</DialogTitle>
            <DialogDescription>
              {t("visitor.theAttachmentTriggerFillsTheCard")}
            </DialogDescription>
          </DialogHeader>
        </Dialog>
      </DialogTrigger>
    </div>
  )
}
