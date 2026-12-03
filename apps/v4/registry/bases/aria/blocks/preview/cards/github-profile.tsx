"use client"

import { useTranslations } from "@/lib/i18n/use-translations"


import { useCopy } from "@/lib/i18n/use-copy"
import { Button } from "@/registry/bases/aria/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/bases/aria/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/registry/bases/aria/ui/field"
import { Input } from "@/registry/bases/aria/ui/input"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/registry/bases/aria/ui/native-select"
import { Textarea } from "@/registry/bases/aria/ui/textarea"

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
              <Input id="name" placeholder="Taylor" />
              <FieldDescription>
                {copyText("Your name may appear around GitHub where you contribute or are mentioned. You can remove it at any time.")} </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="email">{copyText("Public Email")}</FieldLabel>
              <NativeSelect id="email">
                <NativeSelectOption value="taylor@example.com">
                  taylor@example.com
                </NativeSelectOption>
                <NativeSelectOption value="work@example.com">
                  work@example.com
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
