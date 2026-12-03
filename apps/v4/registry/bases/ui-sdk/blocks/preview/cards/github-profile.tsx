"use client"

import { useTranslations } from "@/lib/i18n/use-translations"


import { useCopy } from "@/lib/i18n/use-copy"
import { Button } from "@/registry/bases/ui-sdk/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/bases/ui-sdk/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/registry/bases/ui-sdk/ui/field"
import { Input } from "@/registry/bases/ui-sdk/ui/input"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/registry/bases/ui-sdk/ui/native-select"
import { Textarea } from "@/registry/bases/ui-sdk/ui/textarea"

export function GithubProfile() {
  const { t } = useTranslations()

  const copyText = useCopy()

  return (
    <Card className="mx-auto w-full max-w-md">
      <CardHeader>
        <CardTitle>{copyText("Profile")}</CardTitle>
        <CardDescription>{copyText("Manage your profile information.")}</CardDescription>
      </CardHeader>
      <CardContent>
        <form id="profile">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="name">{copyText("Name")}</FieldLabel>
              <Input id="name" placeholder="shadcn" />
              <FieldDescription>
                {copyText("Your name may appear around GitHub where you contribute or are mentioned. You can remove it at any time.")} </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="email">{copyText("Public Email")}</FieldLabel>
              <NativeSelect id="email">
                <NativeSelectOption value="m@shadcn.com">
                  m@shadcn.com
                </NativeSelectOption>
                <NativeSelectOption value="m@gmail.com">
                  m@gmail.com
                </NativeSelectOption>
              </NativeSelect>
              <FieldDescription>
                {copyText("You can manage verified email addresses in your")}{" "}
                <a href="#email-settings">{copyText("email settings")}</a>.
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="bio">{copyText("Bio")}</FieldLabel>
              <Textarea
                id="bio"
                placeholder={copyText("Tell us a little bit about yourself")}
              />
              <FieldDescription>
                {copyText("You can")} <span>@mention</span> {copyText("other users and organizations to link to them.")} </FieldDescription>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Button form="profile" className="style-sera:w-full">
          {copyText("Save Profile")} </Button>
      </CardFooter>
    </Card>
  )
}
