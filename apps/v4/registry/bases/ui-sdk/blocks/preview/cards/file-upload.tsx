"use client"

import { useTranslations } from "@/lib/i18n/use-translations"


import { useCopy } from "@/lib/i18n/use-copy"
import { Button } from "@/registry/bases/ui-sdk/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/bases/ui-sdk/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/registry/bases/ui-sdk/ui/empty"
import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

export function FileUpload() {
  const { t } = useTranslations()

  const copyText = useCopy()

  return (
    <Card>
      <CardHeader>
        <CardTitle>{copyText("File Upload")}</CardTitle>
        <CardDescription>{copyText("Drag and drop or browse")}</CardDescription>
      </CardHeader>
      <CardContent>
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <IconPlaceholder
                lucide="UploadCloudIcon"
                tabler="IconCloudUpload"
                hugeicons="CloudUploadIcon"
                phosphor="CloudArrowUpIcon"
                remixicon="RiUploadCloudLine"
              />
            </EmptyMedia>
            <EmptyTitle>{copyText("Upload files")}</EmptyTitle>
            <EmptyDescription>{copyText("PNG, JPG, PDF up to 10MB")}</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button>{copyText("Browse Files")}</Button>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  )
}
