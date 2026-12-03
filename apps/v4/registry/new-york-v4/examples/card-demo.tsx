"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/registry/new-york-v4/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/new-york-v4/ui/card"
import { Input } from "@/registry/new-york-v4/ui/input"
import { Label } from "@/registry/new-york-v4/ui/label"

export default function CardDemo() {
  const { t } = useTranslations()

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>{t("examples.card.loginToYourAccount")}</CardTitle>
        <CardDescription>
          {t("ui.login.enterEmailBelowLogin")}
        </CardDescription>
        <CardAction>
          <Button variant="link">{t("examples.card.signUp")}</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">{t("examples.email")}</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">{t("examples.password")}</Label>
                <a
                  href="#"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                >
                  {t("ui.login.forgotYourPassword")}
                </a>
              </div>
              <Input id="password" type="password" required />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button type="submit" className="w-full">
          {t("blocks.login")}
        </Button>
        <Button variant="outline" className="w-full">
          {t("ui.login.withGoogle")}
        </Button>
      </CardFooter>
    </Card>
  )
}
