"use client"

import * as React from "react"

import { fillMessage } from "@/lib/i18n/messages"
import { useTranslations } from "@/lib/i18n/use-translations"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/styles/radix-nova/ui/input-otp"

export default function InputOTPControlled() {
  const { t } = useTranslations()
  const [value, setValue] = React.useState("")

  return (
    <div className="space-y-2">
      <InputOTP
        maxLength={6}
        value={value}
        onChange={(value) => setValue(value)}
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <div className="text-center text-sm">
        {value === "" ? (
          <>{t("examples.inputOtp.enterOneTimePassword")}</>
        ) : (
          <>{fillMessage(t("examples.inputOtp.youEntered"), { value })}</>
        )}
      </div>
    </div>
  )
}
