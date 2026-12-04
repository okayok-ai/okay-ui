"use client"

import * as React from "react"

import { useCopy } from "@/lib/i18n/use-copy"
import { FieldError } from "@/registry/new-york-v4/ui/field"

type ErrorLike = string | { message?: string } | undefined

type LocalizedFieldErrorProps = Omit<
  React.ComponentProps<typeof FieldError>,
  "errors"
> & {
  errors?: ErrorLike[]
}

export function LocalizedFieldError({
  errors,
  ...props
}: LocalizedFieldErrorProps) {
  const copyText = useCopy()

  return (
    <FieldError
      {...props}
      errors={errors?.map((error) => {
        if (typeof error === "string") {
          return { message: copyText(error) }
        }

        if (!error?.message) {
          return error
        }

        return { ...error, message: copyText(error.message) }
      })}
    />
  )
}
