"use client"

import { useTranslations } from "@/lib/i18n/use-translations"

import * as React from "react"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/aria/components/example"
import { Checkbox } from "@/registry/bases/aria/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "@/registry/bases/aria/ui/field"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/bases/aria/ui/table"

export default function CheckboxExample() {
  return (
    <ExampleWrapper>
      <CheckboxBasic />
      <CheckboxWithDescription />
      <CheckboxInvalid />
      <CheckboxDisabled />
      <CheckboxWithTitle />
      <CheckboxInTable />
      <CheckboxGroup />
    </ExampleWrapper>
  )
}

function CheckboxBasic() {
  const { t } = useTranslations()
  return (
    <Example title={t("visitor.basic")}>
      <Field orientation="horizontal">
        <Checkbox id="terms" />
        <FieldLabel htmlFor="terms">{t("examples.shared.acceptTermsAndConditions")}</FieldLabel>
      </Field>
    </Example>
  )
}

function CheckboxWithDescription() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s006")}>
      <Field orientation="horizontal">
        <Checkbox id="terms-2" defaultSelected />
        <FieldContent>
          <FieldLabel htmlFor="terms-2">{t("examples.shared.acceptTermsAndConditions")}</FieldLabel>
          <FieldDescription>
            {t("visitor.byClickingThisCheckboxYouAgree2")}
          </FieldDescription>
        </FieldContent>
      </Field>
    </Example>
  )
}

function CheckboxInvalid() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.inputGroup.invalid")}>
      <Field orientation="horizontal" data-invalid>
        <Checkbox id="terms-3" isInvalid />
        <FieldLabel htmlFor="terms-3">{t("examples.shared.acceptTermsAndConditions")}</FieldLabel>
      </Field>
    </Example>
  )
}

function CheckboxDisabled() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.disabled")}>
      <Field orientation="horizontal">
        <Checkbox id="toggle" isDisabled />
        <FieldLabel htmlFor="toggle">{t("examples.enableNotifications")}</FieldLabel>
      </Field>
    </Example>
  )
}

function CheckboxWithTitle() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h186")}>
      <FieldGroup>
        <FieldLabel htmlFor="toggle-2">
          <Field orientation="horizontal">
            <Checkbox id="toggle-2" defaultSelected />
            <FieldContent>
              <FieldTitle>{t("examples.enableNotifications")}</FieldTitle>
              <FieldDescription>
                {t("visitor.youCanEnableOrDisableNotifications")}
              </FieldDescription>
            </FieldContent>
          </Field>
        </FieldLabel>
        <FieldLabel htmlFor="toggle-4">
          <Field orientation="horizontal" data-disabled>
            <Checkbox id="toggle-4" isDisabled />
            <FieldContent>
              <FieldTitle>{t("examples.enableNotifications")}</FieldTitle>
              <FieldDescription>
                {t("visitor.youCanEnableOrDisableNotifications")}
              </FieldDescription>
            </FieldContent>
          </Field>
        </FieldLabel>
      </FieldGroup>
    </Example>
  )
}

const tableData = [
  {
    id: "1",
    name: "Sarah Chen",
    email: "sarah.chen@example.com",
    role: "Admin",
  },
  {
    id: "2",
    name: "Marcus Rodriguez",
    email: "marcus.rodriguez@example.com",
    role: "User",
  },
  {
    id: "3",
    name: "Priya Patel",
    email: "priya.patel@example.com",
    role: "User",
  },
  {
    id: "4",
    name: "David Kim",
    email: "david.kim@example.com",
    role: "Editor",
  },
]

function CheckboxInTable() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.heading.h187")}>
      <Table>
        <TableHeader>
          <TableHead className="w-8">
            <Checkbox slot="selection" />
          </TableHead>
          <TableHead isRowHeader>{t("examples.name")}</TableHead>
          <TableHead>{t("examples.email")}</TableHead>
          <TableHead>{t("examples.checkbox.role")}</TableHead>
        </TableHeader>
        <TableBody>
          {tableData.map((row) => (
            <TableRow key={row.id}>
              <TableCell>
                <Checkbox id={`row-${row.id}`} slot="selection" />
              </TableCell>
              <TableCell className="font-medium">{row.name}</TableCell>
              <TableCell>{row.email}</TableCell>
              <TableCell>{row.role}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Example>
  )
}

function CheckboxGroup() {
  const { t } = useTranslations()
  return (
    <Example title={t("examples.section.s022")}>
      <Field>
        <FieldLabel>{t("visitor.showTheseItemsOnTheDesktop")}</FieldLabel>
        <Field orientation="horizontal">
          <Checkbox id="finder-pref-9k2-hard-disks-ljj" />
          <FieldLabel
            htmlFor="finder-pref-9k2-hard-disks-ljj"
            className="font-normal"
          >
            {t("visitor.hardDisks")}
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="finder-pref-9k2-external-disks-1yg" />
          <FieldLabel
            htmlFor="finder-pref-9k2-external-disks-1yg"
            className="font-normal"
          >
            {t("visitor.externalDisks")}
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="finder-pref-9k2-cds-dvds-fzt" />
          <FieldLabel
            htmlFor="finder-pref-9k2-cds-dvds-fzt"
            className="font-normal"
          >
            {t("visitor.cdsDvdsAndIpods")}
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="finder-pref-9k2-connected-servers-6l2" />
          <FieldLabel
            htmlFor="finder-pref-9k2-connected-servers-6l2"
            className="font-normal"
          >
            {t("visitor.connectedServers")}
          </FieldLabel>
        </Field>
      </Field>
    </Example>
  )
}
