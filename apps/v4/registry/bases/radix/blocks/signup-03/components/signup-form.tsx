"use client"

import { useTranslations } from "@/lib/i18n/use-translations"


import { useCopy } from "@/lib/i18n/use-copy"
import { cn } from "cn"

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

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { t } = useTranslations()

  const copyText = useCopy()

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">{copyText("Create your account")}</CardTitle>
          <CardDescription>
            {copyText("Enter your email below to create your account")}</CardDescription>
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
              </Field>
              <Field>
                <Field className="grid grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel htmlFor="password">{copyText("Password")}</FieldLabel>
                    <Input id="password" type="password" required />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="confirm-password">
                      {copyText("Confirm Password")}</FieldLabel>
                    <Input id="confirm-password" type="password" required />
                  </Field>
                </Field>
                <FieldDescription>
                  {copyText("Must be at least 8 characters long.")}</FieldDescription>
              </Field>
              <Field>
                <Button type="submit">{copyText("Create Account")}</Button>
                <FieldDescription className="text-center">
                  {copyText("Already have an account?")} <a href="#">{copyText("Sign in")}</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center">
        {copyText("By clicking continue, you agree to our")} <a href="#">{copyText("Terms of Service")}</a>{" "}
        {copyText("and")} <a href="#">{copyText("Privacy Policy")}</a>.
      </FieldDescription>
    </div>
  )
}
