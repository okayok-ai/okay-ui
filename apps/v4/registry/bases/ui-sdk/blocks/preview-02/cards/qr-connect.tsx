"use client"

import { useTranslations } from "@/lib/i18n/use-translations"


import { useCopy } from "@/lib/i18n/use-copy"
import QRCode from "react-qr-code"

import { Button } from "@/registry/bases/ui-sdk/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/bases/ui-sdk/ui/card"

export function QrConnect() {
  const { t } = useTranslations()

  const copyText = useCopy()

  return (
    <Card>
      <CardContent className="flex justify-center pt-6">
        <div className="rounded-xl border bg-white p-4">
          <QRCode
            value="https://ledger.app/connect/jd-4829"
            size={160}
            level="M"
          />
        </div>
      </CardContent>
      <CardHeader className="text-center">
        <CardTitle>{copyText("Scan to connect your mobile device")}</CardTitle>
        <CardDescription>
          {copyText("Open the Ledger mobile app and scan this code to link your device.")} </CardDescription>
      </CardHeader>
      <CardFooter>
        <Button variant="secondary" className="w-full">
          {copyText("Got it")} </Button>
      </CardFooter>
    </Card>
  )
}
