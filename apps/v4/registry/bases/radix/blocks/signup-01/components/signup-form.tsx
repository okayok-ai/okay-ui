"use client"

import { useTranslations } from "@/lib/i18n/use-translations"


import { useCopy } from "@/lib/i18n/use-copy"
import { Button } from "@/registry/bases/radix/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/bases/radix/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/registry/bases/radix/ui/field"
import { Input } from "@/registry/bases/radix/ui/input"

export function SignupForm({ ...props }: React.ComponentProps<typeof Card>) {
  const { t } = useTranslations()

  const copyText = useCopy()

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>{copyText("Create an account")}</CardTitle>
        <CardDescription>
          {copyText("Enter your information below to create your account")}</CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="name">{copyText("Full Name")}</FieldLabel>
              <Input id="name" type="text" placeholder="John Doe" required />
            </Field>
            <Field>
              <FieldLabel htmlFor="email">{copyText("Email")}</FieldLabel>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
              />
              <FieldDescription>
                {copyText("We'll use this to contact you. We will not share your email with anyone else.")}</FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="password">{copyText("Password")}</FieldLabel>
              <Input id="password" type="password" required />
              <FieldDescription>
                {copyText("Must be at least 8 characters long.")}</FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="confirm-password">
                {copyText("Confirm Password")}</FieldLabel>
              <Input id="confirm-password" type="password" required />
              <FieldDescription>{copyText("Please confirm your password.")}</FieldDescription>
            </Field>
            <FieldGroup>
              <Field>
                <Button type="submit">{copyText("Create Account")}</Button>
                <Button variant="outline" type="button">
                  {copyText("Sign up with Google")}</Button>
                <FieldDescription className="px-6 text-center">
                  {copyText("Already have an account?")} <a href="#">{copyText("Sign in")}</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
