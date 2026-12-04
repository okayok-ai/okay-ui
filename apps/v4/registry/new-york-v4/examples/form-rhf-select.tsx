"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import * as z from "zod"

import { useCopy } from "@/lib/i18n/use-copy"
import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/registry/new-york-v4/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/new-york-v4/ui/card"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/registry/new-york-v4/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/registry/new-york-v4/ui/select"

const spokenLanguages = [
  { labelKey: "examples.language.english", value: "en" },
  { labelKey: "examples.language.spanish", value: "es" },
  { labelKey: "examples.language.french", value: "fr" },
  { labelKey: "examples.language.german", value: "de" },
  { labelKey: "examples.language.italian", value: "it" },
  { labelKey: "examples.language.chinese", value: "zh" },
  { labelKey: "examples.language.japanese", value: "ja" },
] as const

const formSchema = z.object({
  language: z
    .string()
    .min(1, "Please select your spoken language.")
    .refine((val) => val !== "auto", {
      message:
        "Auto-detection is not allowed. Please select a specific language.",
    }),
})

export default function FormRhfSelect() {
  const { t } = useTranslations()
  const copyText = useCopy()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      language: "",
    },
  })

  function onSubmit(data: z.infer<typeof formSchema>) {
    toast(t("examples.form.submittedValues"), {
      description: (
        <pre className="mt-2 w-[320px] overflow-x-auto rounded-md bg-code p-4 text-code-foreground">
          <code>{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
      position: "bottom-right",
      classNames: {
        content: "flex flex-col gap-2",
      },
      style: {
        "--border-radius": "calc(var(--radius)  + 4px)",
      } as React.CSSProperties,
    })
  }

  return (
    <Card className="w-full sm:max-w-lg">
      <CardHeader>
        <CardTitle>{t("visitor.languagePreferences")}</CardTitle>
        <CardDescription>
          {t("visitor.selectYourPreferredSpokenLanguage")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form id="form-rhf-select" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="language"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field
                  orientation="responsive"
                  data-invalid={fieldState.invalid}
                >
                  <FieldContent>
                    <FieldLabel htmlFor="form-rhf-select-language">
                      {t("visitor.spokenLanguage")}
                    </FieldLabel>
                    <FieldDescription>
                      {t("visitor.forBestResultsSelectTheLanguage")}
                    </FieldDescription>
                    {fieldState.invalid && (
                      <FieldError
                        errors={[
                          fieldState.error
                            ? {
                                message: copyText(
                                  fieldState.error.message ?? ""
                                ),
                              }
                            : undefined,
                        ]}
                      />
                    )}
                  </FieldContent>
                  <Select
                    name={field.name}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger
                      id="form-rhf-select-language"
                      aria-invalid={fieldState.invalid}
                      className="min-w-[120px]"
                    >
                      <SelectValue placeholder={t("ui.select")} />
                    </SelectTrigger>
                    <SelectContent position="item-aligned">
                      <SelectItem value="auto">{t("visitor.auto")}</SelectItem>
                      <SelectSeparator />
                      {spokenLanguages.map((language) => (
                        <SelectItem key={language.value} value={language.value}>
                          {t(language.labelKey)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <Button type="button" variant="outline" onClick={() => form.reset()}>
            {t("create.reset")}
          </Button>
          <Button type="submit" form="form-rhf-select">
            {t("examples.save")}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  )
}
