"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/styles/radix-nova/ui/field"
import { RadioGroup, RadioGroupItem } from "@/styles/radix-nova/ui/radio-group"

export default function FieldChoiceCard() {
  const { t } = useTranslations()
  return (
    <FieldGroup className="w-full max-w-xs">
      <FieldSet>
        <FieldLegend variant="label">{t("examples.field.computeEnvironment")}</FieldLegend>
        <FieldDescription>
          {t("visitor.selectTheComputeEnvironmentForYour")}
        </FieldDescription>
        <RadioGroup defaultValue="kubernetes">
          <FieldLabel htmlFor="kubernetes-r2h">
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle>{t("examples.field.kubernetes")}</FieldTitle>
                <FieldDescription>
                  {t("visitor.runGpuWorkloadsOnAK8s")}
                </FieldDescription>
              </FieldContent>
              <RadioGroupItem value="kubernetes" id="kubernetes-r2h" />
            </Field>
          </FieldLabel>
          <FieldLabel htmlFor="vm-z4k">
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle>{t("examples.field.virtualMachine")}</FieldTitle>
                <FieldDescription>
                  {t("visitor.accessAClusterToRunGpu")}
                </FieldDescription>
              </FieldContent>
              <RadioGroupItem value="vm" id="vm-z4k" />
            </Field>
          </FieldLabel>
        </RadioGroup>
      </FieldSet>
    </FieldGroup>
  )
}
